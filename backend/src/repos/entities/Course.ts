import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CourseResult } from './CourseResult';
import { Class } from './Class';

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

  // @OneToMany(() => CourseResults, (courseResults) => courseResults.courseId)
  // courseResults?: CourseResults[];

  // @OneToOne(() => Course, (parent_course_id) => parent_course_id.id)
  // parentCourse?: Course;

  // @OneToOne(() => Classes, (classes) => classes.courseId)
  // classes?: Classes;
}
