import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationsService } from './notifications.service';
import { NotificationsController } from './notifications.controller';
import { Setting } from '../settings/entities/setting.entity';
import { Task } from '../tasks/entities/task.entity';
import { Subscription } from '../subscriptions/entities/subscription.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Setting, Task, Subscription])],
  controllers: [NotificationsController],
  providers: [NotificationsService],
})
export class NotificationsModule {}
