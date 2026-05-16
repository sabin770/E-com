require("dotenv").config({ override: true });

const MongodbConfig = {
  url: process.env.MONGODB_URL,
  name: process.env.MONGODB_NAME,
};

const CloudinaryConfig = {
  cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  apiKey: process.env.CLOUDINARY_API_KEY,
  apiSecret: process.env.CLOUDINARY_API_SECRET,
};

const SMTPConfig = {
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  user: process.env.SMTP_USER,
  password: process.env.SMTP_PASSWORD,
  from: process.env.SMTP_FROM_ADDRESS,
};

const AppConfig = {
  frontendUrl: process.env.HOME_URL,
  backendUrl: process.env.BACKEND_URL || "http://localhost:9006",
  jwtSecret: process.env.JWT_SECRET,
  khaltiSecretKey: process.env.KHALTI_LIVE_SECRET_KEY,
  khaltiUrl: process.env.KHALTI_URL,
  khaltiAfterPayment: process.env.KHALLTI_AFTER_PAYMENT_URL,
  resendApiKey: process.env.RESEND_API_KEY,
};

module.exports = {
  MongodbConfig,
  CloudinaryConfig,
  SMTPConfig,
  AppConfig,
};