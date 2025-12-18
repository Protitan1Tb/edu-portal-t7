import { DataSource } from 'typeorm';
import { User } from './entities/User';
import { Policy } from './entities/Policy';
import { UserPolicies } from './entities/UserPolicy';
import { Class } from './entities/Class';
import { Course } from './entities/Course';
import { CourseResult } from './entities/CourseResult';
import { Room } from './entities/Room';
import { Semester } from './entities/Semester';
import { Transaction } from './entities/Transaction';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 6000,
  username: 'postgres',
  password: '123456',
  database: 'postgres',
  synchronize: false, // dong bo giữa entity -> real DB
  logging: true,
  entities: [User, Policy, UserPolicies, Class, Course, CourseResult, Room, Semester, Transaction],
  subscribers: [],
  migrations: [],
});
