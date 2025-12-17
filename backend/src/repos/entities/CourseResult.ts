import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './User';
import { Course } from './Course';

@Entity({
  name: 'course_results',
})
export class CourseResults {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'user_id',
    nullable: false,
  })
  userId: number;

  @Column({
    name: 'course_id',
    nullable: false,
  })
  courseId: number;

  @Column({
    nullable: false,
  })
  mark: string;

  @Column({
    name: 'is_passed',
    nullable: false,
  })
  isPassed: boolean;

  @ManyToOne(() => User, (user) => user.id)
  user?: User;

  @ManyToOne(() => Course, (course) => course.id)
  course?: Course;
}
