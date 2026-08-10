import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('subscriptions')
export class Subscription {
  @PrimaryColumn({ type: 'varchar', length: 500 })
  endpoint: string;

  @Column({ type: 'json' })
  keys: Record<string, string>;
}
