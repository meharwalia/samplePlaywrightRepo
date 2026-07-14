import { UserCredentials } from '../../@types';

export function buildLoginPayload(credentials: UserCredentials): UserCredentials {
  return {
    username: credentials.username,
    password: credentials.password,
  };
}
