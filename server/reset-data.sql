
TRUNCATE TABLE
    "claims",
    "items",
    "email_verification_tokens",
    "password_reset_tokens",
    "refresh_tokens",
    "users"
RESTART IDENTITY CASCADE;
