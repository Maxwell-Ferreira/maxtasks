import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import * as webpush from 'web-push';
import { Setting } from '../settings/entities/setting.entity';
import { Task } from '../tasks/entities/task.entity';
import { Subscription } from '../subscriptions/entities/subscription.entity';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    @InjectRepository(Setting)
    private readonly settingsRepository: Repository<Setting>,
    @InjectRepository(Task)
    private readonly tasksRepository: Repository<Task>,
    @InjectRepository(Subscription)
    private readonly subscriptionsRepository: Repository<Subscription>,
    private readonly configService: ConfigService,
  ) {
    webpush.setVapidDetails(
      this.configService.get<string>(
        'VAPID_SUBJECT',
        'mailto:your-email@example.com',
      ),
      this.configService.get<string>(
        'VAPID_PUBLIC_KEY',
        'BB9W1rG95tWbFz0V75q6lH3_eK1G_3tJ4Pz8_P4nF2K5M7W0wH0Y6kM1Y8pX1G9sM8wH8Z8Y8P8N7W9uC1F9Q9k',
      ),
      this.configService.get<string>(
        'VAPID_PRIVATE_KEY',
        '4c7e6d092d6e40d8928e1d7a9b1c5f8a0e2d3c4b5a6978879605142312019283',
      ),
    );
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async handleCron() {
    this.logger.debug('Running notifications check...');

    const setting = await this.settingsRepository.findOne({
      where: { key: 'notification_offset' },
    });
    const offset = setting ? parseInt(setting.value, 10) : 5;

    const tasks = await this.tasksRepository
      .createQueryBuilder('task')
      .where('task.type = :scheduledType', { scheduledType: 'scheduled' })
      .andWhere('task.time IS NOT NULL')
      .getMany();

    const now = new Date();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();

    for (const task of tasks) {
      if (!task.time) continue;
      const [taskHours, taskMinutes] = task.time.split(':').map(Number);

      const taskTimeInMinutes = taskHours * 60 + taskMinutes;
      const currentTimeInMinutes = currentHours * 60 + currentMinutes;

      if (taskTimeInMinutes - currentTimeInMinutes === offset) {
        await this.sendPushNotification(
          `Task Reminder: ${task.title}`,
          `Your task is scheduled for ${task.time}`,
        );
      }
    }
  }

  async sendPushNotification(title: string, body: string) {
    const subscriptions = await this.subscriptionsRepository.find();

    for (const subscription of subscriptions) {
      const pushSubscription = {
        endpoint: subscription.endpoint,
        keys: subscription.keys as { p256dh: string; auth: string },
      };

      try {
        await webpush.sendNotification(
          pushSubscription,
          JSON.stringify({ title, body }),
        );
      } catch (err) {
        this.logger.error('Error sending push notification', err);
      }
    }
  }
}
