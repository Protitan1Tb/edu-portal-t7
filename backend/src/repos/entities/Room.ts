import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

// Use 'import type' for type-only imports to avoid circular dependency issues at runtime
import type { Class } from './Class';

@Entity({
  name: 'rooms',
})
export class Room {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    unique: true,
    nullable: false,
    type: 'varchar',
  })
  code: string;

  @Column({
    nullable: false,
    type: 'varchar',
  })
  block: string;

  @Column({
    name: 'number_of_seats',
    nullable: false,
    type: 'integer',
  })
  numberOfSeats: number;

  @Column({
    name: 'carryout_room',
    nullable: false,
    type: 'boolean',
  })
  carryoutRoom: boolean;

  // Use string-based relation to avoid circular dependency
  @OneToMany('Class', 'room')
  classes?: Class[];
}
