import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

// Use 'import type' for type-only imports to avoid circular dependency issues at runtime
import type { CourseResult } from './CourseResult';
import type { Class } from './Class';

export enum CourseType {
  required = 'required',
  general = 'general',
  elective = 'elective',
}
@Entity({
  name: 'courses',
})
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    nullable: false,
    unique: true,
    type: 'varchar',
  })
  code: string;

  @Column({
    nullable: false,
    type: 'varchar',
  })
  title: string;

  @Column({
    nullable: false,
    type: 'varchar',
  })
  content: string;

  @Column({
    name: 'parent_course_id',
    nullable: true,
    type: 'integer',
  })
  parentCourseId: number | null;

  @Column({
    nullable: false,
    type: 'integer',
  })
  price: number;

  @Column({
    enum: CourseType,
    default: CourseType.general,
    type: 'enum',
  })
  type: CourseType;

  @Column({
    nullable: false,
    type: 'integer',
  })
  credit: number;

  // Use string-based relation to avoid circular dependency
  @OneToMany('CourseResult', 'course')
  courseResults?: CourseResult[];

  // Self-referencing relation for parent course
  @ManyToOne('Course', 'childCourses')
  @JoinColumn({ name: 'parent_course_id' })
  parentCourse?: Course;

  @OneToMany('Course', 'parentCourse')
  childCourses?: Course[];

  @OneToMany('Class', 'course')
  classes?: Class[];
}
