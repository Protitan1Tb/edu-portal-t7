import { DataSource } from 'typeorm';
import { User } from './entities/User';
import { Policy } from './entities/Policy';
import { UserPolicy } from './entities/UserPolicy';
import { Class } from './entities/Class';
import { Course } from './entities/Course';
import { CourseResult } from './entities/CourseResult';
import { Room } from './entities/Room';
import { Semester } from './entities/Semester';
import { Transaction } from './entities/Transaction';
import { StudentClass } from './entities/StudentClass';
import { Setting } from './entities/Setting';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? '5432'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: false, // dong bo giữa entity -> real DB
  logging: true,
  entities: [
    User,
    Policy,
    UserPolicy,
    Class,
    Course,
    CourseResult,
    Room,
    Semester,
    Transaction,
    StudentClass,
    Setting,
  ],
  subscribers: [],
  migrations: [],
});

export const userRepo = AppDataSource.getRepository(User);
export const policyRepo = AppDataSource.getRepository(Policy);
export const userPoliciesRepo = AppDataSource.getRepository(UserPolicy);
export const classRepo = AppDataSource.getRepository(Class);
export const courseRepo = AppDataSource.getRepository(Course);
export const courseResultRepo = AppDataSource.getRepository(CourseResult);
export const roomRepo = AppDataSource.getRepository(Room);
export const semesterRepo = AppDataSource.getRepository(Semester);
export const transactionRepo = AppDataSource.getRepository(Transaction);
export const studentClassRepo = AppDataSource.getRepository(StudentClass);
export const settingRepo = AppDataSource.getRepository(Setting);
