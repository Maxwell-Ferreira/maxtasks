import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { TaskCompletion } from './entities/task-completion.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly tasksRepository: Repository<Task>,
    @InjectRepository(TaskCompletion)
    private readonly completionsRepository: Repository<TaskCompletion>,
  ) {}

  async findAll(userId: string, dateStr?: string): Promise<any[]> {
    if (!dateStr) {
      return this.tasksRepository.find({ where: { userId } });
    }

    const tasks = await this.tasksRepository
      .createQueryBuilder('task')
      .where('task.userId = :userId', { userId })
      .andWhere(
        '(task.type = :dailyType OR (task.type = :scheduledType AND task.targetDate = :dateStr))',
        { dailyType: 'daily', scheduledType: 'scheduled', dateStr },
      )
      .getMany();

    const completions = await this.completionsRepository.find({
      where: { date: dateStr },
    });

    const completedIds = new Set(completions.map((c) => c.task_id));

    return tasks.map((t) => ({
      ...t,
      completedAt: completedIds.has(t.id) ? dateStr : null,
    }));
  }

  async create(
    userId: string,
    taskDto: Partial<Task>,
  ): Promise<{ message: string }> {
    const task = this.tasksRepository.create({
      id: taskDto.id,
      userId,
      title: taskDto.title,
      type: taskDto.type,
      time: taskDto.time || null,
      targetDate: taskDto.targetDate || null,
    });
    await this.tasksRepository.save(task);
    return { message: 'Task created' };
  }

  async toggleCompletion(
    userId: string,
    id: string,
    date: string,
    completed: boolean,
  ): Promise<{ message: string }> {
    if (!date) {
      throw new BadRequestException('Missing date');
    }

    const task = await this.tasksRepository.findOne({ where: { id, userId } });
    if (!task) {
      throw new BadRequestException('Task not found');
    }

    if (completed) {
      const existing = await this.completionsRepository.findOne({
        where: { task_id: id, date },
      });
      if (!existing) {
        const completion = this.completionsRepository.create({
          task_id: id,
          date,
        });
        await this.completionsRepository.save(completion);
      }
      return { message: 'Task marked as completed' };
    } else {
      await this.completionsRepository.delete({ task_id: id, date });
      return { message: 'Task marked as pending' };
    }
  }

  async remove(userId: string, id: string): Promise<{ message: string }> {
    const task = await this.tasksRepository.findOne({ where: { id, userId } });
    if (!task) {
      throw new BadRequestException('Task not found');
    }
    await this.completionsRepository.delete({ task_id: id });
    await this.tasksRepository.delete(id);
    return { message: 'Task deleted' };
  }
}
