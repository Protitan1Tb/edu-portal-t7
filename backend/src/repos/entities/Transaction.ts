import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

// Use 'import type' for type-only imports to avoid circular dependency issues at runtime
import type { Semester } from './Semester';
import type { User } from './User';

export enum TransactionStatus {
  PAID = 'PAID',
  OVERDUE = 'OVERDUE',
}

@Entity({
  name: 'transactions',
})
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'user_id',
    nullable: false,
    type: 'integer',
  })
  userId: number;

  @Column({
    name: 'semester_id',
    nullable: false,
    type: 'integer',
  })
  semesterId: number;

  @Column({
    type: 'enum',
    enum: TransactionStatus,
    default: TransactionStatus.PAID,
  })
  status: string;

  @Column({
    nullable: false,
    type: 'integer',
  })
  value: number;

  @Column({
    name: 'payment_date',
    nullable: false,
    type: 'date',
  })
  paymentDate: Date;

  // Use string-based relation to avoid circular dependency
  @ManyToOne('User', 'transactions')
  @JoinColumn({ name: 'user_id' })
  user?: User;

  @ManyToOne('Semester', 'transactions')
  @JoinColumn({ name: 'semester_id' })
  semester?: Semester;
}
