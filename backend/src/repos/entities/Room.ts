import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Classes } from './Class';

@Entity({
  name: 'rooms',
})
export class Rooms {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    unique: true,
    nullable: false,
  })
  code: string;

  @Column({
    nullable: false,
  })
  block: string;

  @Column({
    name: 'number_of_seats',
    nullable: false,
  })
  numberOfSeats: number;

  @Column({
    name: 'carryout_room',
    nullable: false,
  })
  carryoutRoom: boolean;

  @OneToOne(() => Classes, (classes) => classes.roomId)
  classes?: Classes;
}
