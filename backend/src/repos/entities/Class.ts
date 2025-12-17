import { Column, Entity, ManyToOne, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Semesters } from './Semester';
import { User } from './User';
import { Course } from './Course';
import { Rooms } from './Room';

@Entity({
  name: 'classes',
})
export class Classes {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'student_id',
    nullable: false,
  })
  studentId: number;

  @Column({
    name: ' lecturer_id',
    nullable: false,
  })
  lecturerId: number;

  @Column({
    name: 'course_id',
    nullable: false,
  })
  courseId: number;

  @Column({
    nullable: false,
  })
  count: number;

  @Column({
    name: 'room_id',
    nullable: false,
  })
  roomId: number;

  @Column({
    name: 'from_session',
    nullable: false,
  })
  fromSession: number;

  @Column({
    name: 'to_session',
    nullable: false,
  })
  toSession: number;

  @Column({
    name: 'semester_id',
    nullable: false,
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
