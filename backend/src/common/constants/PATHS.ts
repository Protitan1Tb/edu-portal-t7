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
    GetByUser: '/user/:userId',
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

  Settings: {
    Base: '/settings',
    Get: '/all',
    GetByName: '/:name',
    Create: '/create',
    Update: '/:name',
    UpdateBulk: '/bulk',
    Delete: '/:name',
  },
  Transactions: {
    Base: '/transactions',
    Create: '/create',
    Get: '/all',
    GetByUser: '/user/:userId',
  },
} as const;
