import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

// Use 'import type' for type-only imports to avoid circular dependency issues at runtime
import type { Transaction } from './Transaction';
import type { Class } from './Class';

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

  // Use string-based relation to avoid circular dependency
  @OneToMany('Transaction', 'semester')
  transactions?: Transaction[];

  @OneToMany('Class', 'semester')
  classes?: Class[];
}
