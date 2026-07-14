import { env } from './env';

export const envConfig = {
  baseUrl: env.BASE_URL,
  apiBaseUrl: env.API_BASE_URL,
  credentials: {
    standardUser: { username: env.STANDARD_USER, password: env.PASSWORD },
    lockedUser: { username: env.LOCKED_USER, password: env.PASSWORD },
    problemUser: { username: env.PROBLEM_USER, password: env.PASSWORD },
    performanceUser: { username: env.PERFORMANCE_USER, password: env.PASSWORD },
    errorUser: { username: env.ERROR_USER, password: env.PASSWORD },
    visualUser: { username: env.VISUAL_USER, password: env.PASSWORD },
  },
};
