import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

// Use 'import type' for type-only imports to avoid circular dependency issues at runtime
import type { Semester } from './Semester';
import type { User } from './User';
import type { Course } from './Course';
import type { Room } from './Room';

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
    name: 'lecturer_id',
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

  // Use string-based relation to avoid circular dependency
  @ManyToOne('Semester', 'classes')
  @JoinColumn({ name: 'semester_id' })
  semester?: Semester;

  @ManyToOne('User', 'lecturedClasses')
  @JoinColumn({ name: 'lecturer_id' })
  lecturer?: User;

  @ManyToOne('User', 'classes')
  @JoinColumn({ name: 'student_id' })
  student?: User;

  @ManyToOne('Course', 'classes')
  @JoinColumn({ name: 'course_id' })
  course?: Course;

  @ManyToOne('Room', 'classes')
  @JoinColumn({ name: 'room_id' })
  room?: Room;
}
