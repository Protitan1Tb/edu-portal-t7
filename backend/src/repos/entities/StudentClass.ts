import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './User';
import { Class } from './Class';

@Entity({
  name: 'student_class',
})
export class StudentClass {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'student_id',
    nullable: false,
    type: 'integer',
  })
  studentId: number;
  @Column({
    name: 'class_id',
    nullable: false,
    type: 'integer',
  })
  classId: number;

  @ManyToOne('User', 'studentClasses')
  @JoinColumn({ name: 'student_id' })
  student?: User;

  @ManyToOne('Class', 'classStudents')
  @JoinColumn({ name: 'class_id' })
  class?: Class;
}
