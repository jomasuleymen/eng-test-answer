import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from '@modules/auth/entities/user.entity';
import { Round } from './round.entity';

@Entity('scores')
@Unique(['user', 'round'])
export class Score {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, { eager: false })
  @JoinColumn({ name: 'user_login' })
  user!: User;

  @Column({ name: 'user_login' })
  userLogin!: string;

  @ManyToOne(() => Round, { eager: false })
  @JoinColumn({ name: 'round_uuid' })
  round!: Round;

  @Column({ name: 'round_uuid' })
  roundUuid!: string;

  @Column({ type: 'int', default: 0 })
  score!: number;

  @Column({ type: 'int', default: 0 })
  taps!: number;
}
