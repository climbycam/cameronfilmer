export const base44 = {
  auth: {
    me: () => Promise.reject(new Error('Not authenticated')),
    logout: () => {},
    redirectToLogin: () => {},
  },
  entities: {
    Application: {
      create: (data) => Promise.resolve(data),
    },
  },
  integrations: {
    Core: {
      SendEmail: (data) => Promise.resolve(data),
    },
  },
  appLogs: {
    logUserInApp: () => Promise.resolve(),
  },
};
