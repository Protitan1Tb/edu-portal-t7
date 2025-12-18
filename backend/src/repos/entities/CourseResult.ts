import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

// Use 'import type' for type-only imports to avoid circular dependency issues at runtime
import type { User } from './User';
import type { Course } from './Course';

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

  // Use string-based relation to avoid circular dependency
  @ManyToOne('User', 'courseResults')
  @JoinColumn({ name: 'user_id' })
  user?: User;

  @ManyToOne('Course', 'courseResults')
  @JoinColumn({ name: 'course_id' })
  course?: Course;
}
