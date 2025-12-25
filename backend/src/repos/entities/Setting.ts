// create entity with name, value all are string
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  name: 'settings',
})
export class Setting {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'name',
    nullable: false,
    type: 'varchar',
    unique: true,
  })
  name: string;

  @Column({
    name: 'value',
    nullable: true,
    type: 'varchar',
  })
  value: string;
}
