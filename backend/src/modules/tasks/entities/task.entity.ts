import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { TaskCompletion } from './task-completion.entity';

@Entity('tasks')
export class Task {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'varchar', length: 50 })
  type: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  time: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  targetDate: string | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  completedAt: string | null;

  @OneToMany(() => TaskCompletion, (completion) => completion.task)
  completions: TaskCompletion[];
}
