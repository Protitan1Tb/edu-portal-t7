import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Class } from './Class';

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

  // @OneToOne(() => Classes, (classes) => classes.roomId)
  // classes?: Classes;
}
