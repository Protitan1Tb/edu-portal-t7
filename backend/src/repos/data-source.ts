import { DataSource } from 'typeorm';
import { User } from './entities/User';
import { Policy } from './entities/Policy';
import { UserPolicies } from './entities/UserPolicy';
import { Classes } from './entities/Class';
import { Course } from './entities/Course';
import { CourseResults } from './entities/CourseResult';
import { Rooms } from './entities/Room';
import { Semesters } from './entities/Semester';
import { Transactions } from './entities/Transaction';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 6000,
  username: 'postgres',
  password: '123456',
  database: 'postgres',
  synchronize: false, // dong bo giữa entity -> real DB
  logging: true,
  entities: [
    User,
    Policy,
    UserPolicies,
    Classes,
    Course,
    CourseResults,
    Rooms,
    Semesters,
    Transactions,
  ],
  subscribers: [],
  migrations: [],
});
