import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as webpush from 'web-push';
import { ConfigService } from '@nestjs/config';
import { Task } from '../tasks/entities/task.entity';
import { TaskCompletion } from '../tasks/entities/task-completion.entity';
import { Setting } from '../settings/entities/setting.entity';
import { Subscription } from '../subscriptions/entities/subscription.entity';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private configService: ConfigService,
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
    @InjectRepository(TaskCompletion)
    private taskCompletionsRepository: Repository<TaskCompletion>,
    @InjectRepository(Setting)
    private settingsRepository: Repository<Setting>,
    @InjectRepository(Subscription)
    private subscriptionsRepository: Repository<Subscription>,
  ) {
    const publicVapidKey = this.configService.get<string>('VAPID_PUBLIC_KEY');
    const privateVapidKey = this.configService.get<string>('VAPID_PRIVATE_KEY');

    if (publicVapidKey && privateVapidKey) {
      webpush.setVapidDetails(
        'mailto:test@example.com',
        publicVapidKey,
        privateVapidKey,
      );
    } else {
      this.logger.warn('VAPID keys not set in environment variables');
    }
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async handleCron() {
    try {
      const now = new Date();

      const setting = await this.settingsRepository.findOne({
        where: { key: 'notification_offset' },
      });
      const offset = parseInt(setting?.value || '5', 10);

      const targetDateObj = new Date(now.getTime() + offset * 60000);
      const targetHour = String(targetDateObj.getHours()).padStart(2, '0');
      const targetMinute = String(targetDateObj.getMinutes()).padStart(2, '0');
      const targetTime = `${targetHour}:${targetMinute}`;

      const currentDateStr = now.toISOString().split('T')[0];

      const tasks = await this.tasksRepository.find({
        where: { time: targetTime },
      });

      for (const task of tasks) {
        if (task.type === 'scheduled' && task.targetDate !== currentDateStr) {
          continue;
        }

        const isCompleted = await this.taskCompletionsRepository.findOne({
          where: { task: { id: task.id }, date: currentDateStr },
        });

        if (!isCompleted) {
          await this.sendPushNotification(
            task.title,
            `Sua tarefa está programada para as ${task.time}!`,
          );
        }
      }
    } catch (error) {
      this.logger.error('Error running notification cron job', error);
    }
  }

  async sendPushNotification(title: string, body: string) {
    const payload = JSON.stringify({ title, body });
    const subscriptions = await this.subscriptionsRepository.find();

    const promises = subscriptions.map(async (subEntity) => {
      try {
        const sub = {
          endpoint: subEntity.endpoint,
          keys: subEntity.keys as { p256dh: string; auth: string },
        };
        await webpush.sendNotification(sub, payload);
      } catch (error: any) {
        this.logger.error(`Error sending to ${subEntity.endpoint}`, error);
        if (
          error &&
          // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
          (error.statusCode === 410 || error.statusCode === 404)
        ) {
          await this.subscriptionsRepository.delete(subEntity.endpoint);
        }
      }
    });

    await Promise.all(promises);
  }
}
