import { Entity, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Task } from './task.entity';

@Entity('task_completions')
export class TaskCompletion {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  task_id: string;

  @PrimaryColumn({ type: 'varchar', length: 50 })
  date: string;

  @ManyToOne(() => Task, (task) => task.completions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'task_id' })
  task: Task;
}
