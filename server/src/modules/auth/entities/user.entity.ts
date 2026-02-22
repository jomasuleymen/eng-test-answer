import { Column, Entity, PrimaryColumn } from 'typeorm';
import { UserRole } from '@common/types/jwt-payload.interface';

@Entity('users')
export class User {
  @PrimaryColumn({ type: 'varchar' })
  login!: string;

  @Column({ type: 'varchar' })
  password_hash!: string;

  @Column({ type: 'varchar', default: UserRole.User })
  role!: UserRole;
}
