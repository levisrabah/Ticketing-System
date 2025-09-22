import dotenv from 'dotenv';
dotenv.config();

export const config = {
  databaseUrl: process.env.DATABASE_URL as string,
  jwtSecret: process.env.JWT_SECRET as string,
  hmacSecretKey: process.env.HMAC_SECRET_KEY as string,
  mpesa: {
    consumerKey: process.env.MPESA_CONSUMER_KEY as string,
    consumerSecret: process.env.MPESA_CONSUMER_SECRET as string,
    businessShortCode: process.env.MPESA_BUSINESS_SHORT_CODE as string,
    passkey: process.env.MPESA_PASSKEY as string,
    callbackUrl: process.env.MPESA_CALLBACK_URL as string,
  },
  smtp: {
    host: process.env.SMTP_HOST as string,
    port: parseInt(process.env.SMTP_PORT || '587'),
    user: process.env.SMTP_USER as string,
    pass: process.env.SMTP_PASS as string,
  },
  emailFrom: process.env.EMAIL_FROM as string,
};
