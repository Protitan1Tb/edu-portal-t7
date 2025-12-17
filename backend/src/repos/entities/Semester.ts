import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Transactions } from './Transaction';
import { Classes } from './Class';

@Entity({
  name: 'semesters',
})
export class Semesters {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'name',
    nullable: false,
  })
  name: string;

  @Column({
    name: 'from_year',
    nullable: false,
  })
  fromYear: number;

  @Column({
    name: 'to_year',
    nullable: false,
  })
  toYear: number;

  // @OneToMany(() => Transactions, (transactions) => transactions.semesterId)
  // transactions?: Transactions[];

  // @OneToMany(() => Classes, (classes) => classes.semesterId)
  // classes?: Classes[];
}
