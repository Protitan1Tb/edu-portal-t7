import { Column, Entity, ManyToOne, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Semester } from './Semester';
import { User } from './User';
import { Course } from './Course';
import { Room } from './Room';

@Entity({
  name: 'classes',
})
export class Class {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'student_id',
    nullable: false,
    type: 'integer',
  })
  studentId: number;

  @Column({
    name: ' lecturer_id',
    nullable: false,
    type: 'integer',
  })
  lecturerId: number;

  @Column({
    name: 'course_id',
    nullable: false,
    type: 'integer',
  })
  courseId: number;

  @Column({
    nullable: false,
    type: 'integer',
  })
  count: number;

  @Column({
    name: 'room_id',
    nullable: false,
    type: 'integer',
  })
  roomId: number;

  @Column({
    name: 'from_session',
    nullable: false,
    type: 'integer',
  })
  fromSession: number;

  @Column({
    name: 'to_session',
    nullable: false,
    type: 'integer',
  })
  toSession: number;

  @Column({
    name: 'semester_id',
    nullable: false,
    type: 'integer',
  })
  semesterId: number;

  // @ManyToOne(() => Semesters, (semesters) => semesters.id)
  // semester?: Semesters;

  // @OneToOne(() => User, (lecturer) => lecturer.id)
  // lecturer?: User;

  // @ManyToOne(() => User, (student) => student.id)
  // student?: User;

  // @OneToOne(() => Course, (course) => course.id)
  // course?: Course;

  // @OneToOne(() => Rooms, (room) => room.id)
  // room?: Rooms;
}
