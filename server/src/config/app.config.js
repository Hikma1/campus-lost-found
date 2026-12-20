/**
 * Central application configuration.
 * All business constants live here — never scattered across the codebase.
 */
export const APP_CONFIG = {
  AAU_EMAIL_DOMAIN: 'aau.edu.et',

  // Token expiry
  ACCESS_TOKEN_EXPIRY: '7d',
  REFRESH_TOKEN_EXPIRY: '30d',

  // Email token expiry (milliseconds)
  EMAIL_VERIFICATION_EXPIRY_MS: 24 * 60 * 60 * 1000,  // 24 hours
  PASSWORD_RESET_EXPIRY_MS:     60 * 60 * 1000,         // 1 hour
};
