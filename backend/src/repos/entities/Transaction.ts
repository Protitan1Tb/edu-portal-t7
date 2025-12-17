import { Semester } from './Semester';
import { User } from './User';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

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

  // @ManyToOne(() => User, (user) => user.id)
  // user?: User;

  // @ManyToOne(() => Semesters, (semesters) => semesters.id)
  // semester?: Semesters;
}
