import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type RoundStatus = 'cooldown' | 'active' | 'finished';

@Entity('rounds')
export class Round {
  @PrimaryGeneratedColumn('uuid')
  uuid!: string;

  @Column({ type: 'timestamptz' })
  start_datetime!: Date;

  @Column({ type: 'timestamptz' })
  end_datetime!: Date;

  @Column({ type: 'int', default: 0 })
  score!: number;

  get status(): RoundStatus {
    const now = new Date();
    if (now < this.start_datetime) return 'cooldown';
    if (now <= this.end_datetime) return 'active';
    return 'finished';
  }
}
