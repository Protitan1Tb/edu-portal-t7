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
  Policies: {},
} as const;
