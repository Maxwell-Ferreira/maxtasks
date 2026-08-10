import express from 'express';
import webpush from 'web-push';
import cors from 'cors';
import dotenv from 'dotenv';
import cron from 'node-cron';
import db from './database';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const publicVapidKey = process.env.VAPID_PUBLIC_KEY;
const privateVapidKey = process.env.VAPID_PRIVATE_KEY;

if (!publicVapidKey || !privateVapidKey) {
  console.error('VAPID keys must be set in .env');
  process.exit(1);
}

webpush.setVapidDetails(
  'mailto:test@example.com',
  publicVapidKey,
  privateVapidKey
);

app.get('/vapidPublicKey', (req, res) => {
  res.status(200).send(publicVapidKey);
});

// --- SUBSCRIPTIONS ---
app.post('/subscribe', (req, res) => {
  const subscription = req.body;
  
  if (!subscription || !subscription.endpoint || !subscription.keys) {
    return res.status(400).json({ error: 'Invalid subscription object' });
  }

  db.run(
    'INSERT OR REPLACE INTO subscriptions (endpoint, keys) VALUES (?, ?)', 
    [subscription.endpoint, JSON.stringify(subscription.keys)], 
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({});
    }
  );
});

// --- SETTINGS ---
app.get('/settings', (req, res) => {
  db.all('SELECT * FROM settings', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const settings = rows.reduce((acc: any, row: any) => {
      acc[row.key] = row.value;
      return acc;
    }, {});
    res.json(settings);
  });
});

app.put('/settings', (req, res) => {
  const { offset } = req.body;
  if (offset !== undefined) {
    db.run(
      'UPDATE settings SET value = ? WHERE key = ?',
      [String(offset), 'notification_offset'],
      (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Settings updated' });
      }
    );
  } else {
    res.status(400).json({ error: 'Missing offset' });
  }
});

// --- TASKS ---
app.get('/tasks', (req, res) => {
  const dateStr = req.query.date as string;
  
  // Se não passar data, retorna todas as tarefas (útil para a tela de gerenciamento)
  if (!dateStr) {
    db.all('SELECT * FROM tasks', (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      return res.json(rows);
    });
    return;
  }

  // Find daily tasks AND scheduled tasks for this date
  db.all('SELECT * FROM tasks WHERE type = "daily" OR (type = "scheduled" AND targetDate = ?)', [dateStr], (err, tasks) => {
    if (err) return res.status(500).json({ error: err.message });
    
    // Check completions for this date
    db.all('SELECT task_id FROM task_completions WHERE date = ?', [dateStr], (err, completions) => {
      if (err) return res.status(500).json({ error: err.message });
      
      const completedIds = new Set(completions.map((c: any) => c.task_id));
      
      const enrichedTasks = tasks.map((t: any) => ({
        ...t,
        completedAt: completedIds.has(t.id) ? dateStr : null
      }));
      
      res.json(enrichedTasks);
    });
  });
});

app.post('/tasks', (req, res) => {
  const { id, title, type, time, targetDate } = req.body;
  db.run(
    'INSERT INTO tasks (id, title, type, time, targetDate) VALUES (?, ?, ?, ?, ?)',
    [id, title, type, time || null, targetDate || null],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: 'Task created' });
    }
  );
});

app.put('/tasks/:id/toggle', (req, res) => {
  const { id } = req.params;
  const { date, completed } = req.body; // completed is boolean

  if (!date) return res.status(400).json({ error: 'Missing date' });

  if (completed) {
    db.run(
      'INSERT OR IGNORE INTO task_completions (task_id, date) VALUES (?, ?)',
      [id, date],
      (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Task marked as completed' });
      }
    );
  } else {
    db.run(
      'DELETE FROM task_completions WHERE task_id = ? AND date = ?',
      [id, date],
      (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Task marked as pending' });
      }
    );
  }
});

app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM tasks WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    // Cleanup completions
    db.run('DELETE FROM task_completions WHERE task_id = ?', [id]);
    res.json({ message: 'Task deleted' });
  });
});

// --- CRON JOB ---
cron.schedule('* * * * *', () => {
  const now = new Date();
  const currentDate = now.toISOString().split('T')[0];

  // Get notification offset
  db.get("SELECT value FROM settings WHERE key = 'notification_offset'", (err, row: any) => {
    if (err) return console.error('Cron error fetching settings', err);
    const offset = parseInt(row?.value || '5', 10);

    // Calculate target time (now + offset minutes)
    const targetDateObj = new Date(now.getTime() + offset * 60000);
    const targetHour = String(targetDateObj.getHours()).padStart(2, '0');
    const targetMinute = String(targetDateObj.getMinutes()).padStart(2, '0');
    const targetTime = `${targetHour}:${targetMinute}`;

    db.all('SELECT * FROM tasks WHERE time = ?', [targetTime], (err, tasks) => {
      if (err) return console.error('Cron error fetching tasks', err);

      tasks.forEach((task: any) => {
        // Also check if scheduled task is for today
        if (task.type === 'scheduled' && task.targetDate !== currentDate) {
          return;
        }

        // Check if completed today
        db.get('SELECT 1 FROM task_completions WHERE task_id = ? AND date = ?', [task.id, currentDate], (err, comp) => {
          if (err) return console.error('Error checking completion', err);
          if (!comp) {
            sendPushNotification(task.title, `Sua tarefa está programada para as ${task.time}!`);
          }
        });
      });
    });
  });
});

function sendPushNotification(title: string, body: string) {
  const payload = JSON.stringify({ title, body });
  db.all('SELECT * FROM subscriptions', async (err, rows) => {
    if (err) return console.error('Error fetching subscriptions', err);

    const promises = rows.map((row: any) => {
      const sub = { endpoint: row.endpoint, keys: JSON.parse(row.keys) };
      return webpush.sendNotification(sub, payload).catch((error) => {
        console.error('Error sending notification, removing subscription', error);
        db.run('DELETE FROM subscriptions WHERE endpoint = ?', [sub.endpoint]);
      });
    });
    await Promise.all(promises);
  });
}

// Keep the manual send route just for testing
app.post('/send-notification', async (req, res) => {
  const { title, body } = req.body;
  sendPushNotification(title, body);
  res.status(200).json({ message: 'Notifications triggered' });
});

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
