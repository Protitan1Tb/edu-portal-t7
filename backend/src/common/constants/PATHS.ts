export default {
  Base: '/api',
  Users: {
    Base: '/users',
    Get: '/all',
    Register: '/register',
    Update: '/update',
    Delete: '/delete/:id',
    Login: '/login',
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
  Policies: {},
} as const;
