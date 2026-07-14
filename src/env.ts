import * as dotenv from 'dotenv';
dotenv.config();

export const env = {
  BASE_URL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  STANDARD_USER: process.env.STANDARD_USER ?? 'standard_user',
  LOCKED_USER: process.env.LOCKED_USER ?? 'locked_out_user',
  PROBLEM_USER: process.env.PROBLEM_USER ?? 'problem_user',
  PERFORMANCE_USER: process.env.PERFORMANCE_USER ?? 'performance_glitch_user',
  ERROR_USER: process.env.ERROR_USER ?? 'error_user',
  VISUAL_USER: process.env.VISUAL_USER ?? 'visual_user',
  PASSWORD: process.env.PASSWORD ?? 'secret_sauce',
  API_BASE_URL: process.env.API_BASE_URL ?? 'https://www.saucedemo.com',
};
