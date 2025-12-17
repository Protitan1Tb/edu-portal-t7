import { DataSource } from 'typeorm';
import { User } from './entities/User';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 6000,
  username: 'postgres',
  password: '123456',
  database: 'postgres',
  synchronize: false, // dong bo giữa entity -> real DB
  logging: true,
  entities: [User],
  subscribers: [],
  migrations: [],
});
