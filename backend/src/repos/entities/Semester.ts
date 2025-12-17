import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Transaction } from './Transaction';
import { Class } from './Class';

@Entity({
  name: 'semesters',
})
export class Semester {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'name',
    nullable: false,
    type: 'varchar',
  })
  name: string;

  @Column({
    name: 'from_year',
    nullable: false,
    type: 'integer',
  })
  fromYear: number;

  @Column({
    name: 'to_year',
    nullable: false,
    type: 'integer',
  })
  toYear: number;

  // @OneToMany(() => Transactions, (transactions) => transactions.semesterId)
  // transactions?: Transactions[];

  // @OneToMany(() => Classes, (classes) => classes.semesterId)
  // classes?: Classes[];
}
