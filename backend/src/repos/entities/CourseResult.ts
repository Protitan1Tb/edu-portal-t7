import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './User';
import { Course } from './Course';

@Entity({
  name: 'course_results',
})
export class CourseResult {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'user_id',
    nullable: false,
    type: 'integer',
  })
  userId: number;

  @Column({
    name: 'course_id',
    nullable: false,
    type: 'integer',
  })
  courseId: number;

  @Column({
    nullable: false,
    type: 'varchar',
  })
  mark: string;

  @Column({
    name: 'is_passed',
    nullable: false,
    type: 'boolean',
  })
  isPassed: boolean;

  // @ManyToOne(() => User, (user) => user.id)
  // user?: User;

  // @ManyToOne(() => Course, (course) => course.id)
  // course?: Course;
}
