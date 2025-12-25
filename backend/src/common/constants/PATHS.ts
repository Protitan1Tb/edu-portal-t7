import { Class } from '@src/repos/entities/Class';
import { Transaction } from 'typeorm';

export default {
  Base: '/api',
  Auth: {
    Base: '/auth',
    forgetPassword: '/forget-password',
    resetPassword: '/reset-password',
    login: '/login',
    register: '/register',
  },
  Users: {
    Base: '/users',
    Get: '/all',
    Update: '/update',
    Delete: '/delete/:id',
  },
  Coures: {
    Base: '/courses',
    Create: '/create',
    Update: '/update/:id',
    Delete: '/delete/:id',
    Get: '/all',
  },
  Rooms: {
    Base: '/rooms',
    Create: '/create',
    Update: '/update/:id',
    Delete: '/delete/:id',
    Get: '/all',
  },
  Classes: {
    Base: '/classes',
    Create: '/create',
    Update: '/update/:id',
    Delete: '/delete/:id',
    Get: '/all',
    Register: '/register',
  },
  Policies: {
    Base: '/policies',
    Create: '/create',
    Update: '/update/:id',
    Delete: '/delete/:id',
    Get: '/all',
  },
  Semesters: {
    Base: '/semesters',
    Get: '/all',
  },

  Transaction: {
    Base: '/transactions',
    Create: '/create',
    Get: '/all',
  },
} as const;
