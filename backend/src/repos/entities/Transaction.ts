import { Semesters } from './Semester';
import { User } from './User';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

export enum TransactionStatus {
  PAID = 'PAID',
  OVERDUE = 'OVERDUE',
}
@Entity({
  name: 'transactions',
})
export class Transactions {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'user_id',
    nullable: false,
  })
  userId: number;
  @Column({
    name: 'semester_id',
    nullable: false,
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
  })
  value: number;

  @Column({
    name: 'payment_date',
    nullable: false,
  })
  paymentDate: Date;

  @ManyToOne(() => User, (user) => user.id)
  user?: User;

  @ManyToOne(() => Semesters, (semesters) => semesters.id)
  semester?: Semesters;
}
