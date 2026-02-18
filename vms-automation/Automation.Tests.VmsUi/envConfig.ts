import * as dotenv from 'dotenv';

dotenv.config();

export const config = {
  adminUrl: process.env.ADMIN_URL || '',
  volunteerUrl: process.env.VOLUNTEER_URL || '',
  email: process.env.EMAIL as string,
  password: process.env.PASSWORD as string,
  emailVolunteer: process.env.EMAIL_VOLUNTEER as string,
  passwordVolunteer: process.env.VOLUNTEER_PASSWORD as string,
  resetPasswordEmail: process.env.RESET_PASSWORD_EMAIL as string,
  readOnlyManagerEmail: process.env.READ_ONLY_MANAGER_EMAIL as string,
  readOnlyManagerPassword: process.env.READ_ONLY_MANAGER_PASSWORD as string,
  roleManagerEmail: process.env.ROLE_MANAGER_EMAIL as string,
  roleManagerPassword: process.env.ROLE_MANAGER_PASSWORD as string,
  authToken: process.env.AUTH_TOKEN as string,
  admin_homeUrl: process.env.ADMIN_HOME_URL as string,
  apiBaseUrl: process.env.API_BASE_URL as string,
};
