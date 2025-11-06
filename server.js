const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
dotenv.config();

require('./config/db');
const bootstrapAdmin = require('./utils/bootstrapAdmin');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// ✅ Allow frontend (Vercel + local)
const allowedOrigins = [
  'https://secureauth-frontend.vercel.app', // frontend on Vercel
  'http://localhost:3000', // local dev
];

// ✅ CORS setup: allow credentials (cookies) + multiple origins
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

// ✅ Middlewares
app.use(express.json());
app.use(cookieParser());

// ✅ Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

// ✅ Initialize default admin user if configured
bootstrapAdmin();

// ✅ Export app for Vercel (serverless)
module.exports = app;

// ✅ Only start server locally
if (process.env.NODE_ENV !== 'production') {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`Server running locally on port ${port}`));
}
