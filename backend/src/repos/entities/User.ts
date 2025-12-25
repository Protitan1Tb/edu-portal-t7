import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';

// Use 'import type' for type-only imports to avoid circular dependency issues at runtime
import type { UserPolicy } from './UserPolicy';
import type { Transaction } from './Transaction';
import type { Class } from './Class';
import type { CourseResult } from './CourseResult';
import { StudentClass } from './StudentClass';

export enum UserRole {
  student = 'student',
  lecturer = 'lecturer',
  academic = 'academic',
  accountant = 'accountant',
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
    default: UserRole.student,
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
    unique: true,
    nullable: true,
    type: 'varchar',
  })
  forgetPasswordToken?: string | null;

  // Relations use arrow functions to avoid circular dependency issues
  // The arrow function defers resolution until runtime when all modules are loaded
  @OneToMany('UserPolicy', 'user')
  userPolicies?: UserPolicy[];

  @OneToMany('Transaction', 'user')
  transactions?: Transaction[];

  @OneToMany('StudentClass', 'student')
  studentClasses?: StudentClass[];

  @OneToMany('Class', 'lecturer')
  lecturedClasses?: Class[];

  @OneToMany('CourseResult', 'user')
  courseResults?: CourseResult[];
}
