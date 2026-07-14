export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      BASE_URL?: string;
      STANDARD_USER?: string;
      LOCKED_USER?: string;
      PROBLEM_USER?: string;
      PERFORMANCE_USER?: string;
      ERROR_USER?: string;
      VISUAL_USER?: string;
      PASSWORD?: string;
      API_BASE_URL?: string;
    }
  }
}
