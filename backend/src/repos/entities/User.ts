import { Entity, Column, PrimaryGeneratedColumn, Collection, ManyToOne, OneToMany } from 'typeorm';
import { UserPolicies } from './UserPolicy';
import { Transaction } from './Transaction';
import { Class } from './Class';
import { CourseResult } from './CourseResult';

export enum UserRole {
  STUDENT = 'STUDENT',
  LECTURER = 'LECTURER',
}

@Entity({
  name: 'users',
})
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    unique: true,
    nullable: false,
    type: 'varchar',
  })
  username: string;

  @Column({
    name: 'hashed_password',
    nullable: false,
    type: 'varchar',
  })
  hashedPassword: string;

  @Column({
    enum: UserRole,
    default: UserRole.STUDENT,
    type: 'enum',
  })
  role: UserRole;

  @Column({
    unique: true,
    nullable: false,
    type: 'varchar',
  })
  email: string;

  @Column({
    name: 'forget_password_token',
    nullable: true,
    type: 'varchar',
  })
  forgetPasswordToken?: string;

  // @OneToMany(() => UserPolicies, (userPolicies) => userPolicies.user)
  // userPolicies?: UserPolicies[];

  // @OneToMany(() => Transactions, (transactions) => transactions.userId)
  // transactions?: Collection<Transactions>;

  // @OneToMany(() => Classes, (classes) => classes.studentId)
  // classes?: Collection<Classes>;

  // @OneToMany(() => Classes, (classes) => classes.lecturerId)
  // lecturedClasses?: Collection<Classes>;

  // @OneToMany(() => CourseResults, (courseResults) => courseResults.userId)
  // courseResults?: Collection<CourseResults>;
}
