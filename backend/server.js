import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './src/config/database.js';
import authRouter from './src/router/AuthRouter.js';
import commuterRouter from './src/router/CommuterRouter.js';
import searchRouter from './src/router/SearchRouter.js';
import notificationRouter from './src/router/NotificationRouter.js';
import issueRouter from './src/router/IssueRouter.js';

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Enhanced CORS configuration for better connectivity
const corsOptions = {
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:3000', 'http://127.0.0.1:5173', 'http://127.0.0.1:5174', 'http://127.0.0.1:5175', 'http://127.0.0.1:3000'],
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With'],
  exposedHeaders: ['Content-Length', 'X-Total-Count'],
  optionsSuccessStatus: 200,
  preflightContinue: false
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`📡 ${new Date().toISOString()} - ${req.method} ${req.url} - Origin: ${req.headers.origin || 'Unknown'}`);
  next();
});

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Commuter Alerts Backend API' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Auth routes
app.use('/api/auth', authRouter);

// Commuter routes
app.use('/api/commuter', commuterRouter);

// Search routes
app.use('/api/search', searchRouter);

// Notification routes
app.use('/api/notifications', notificationRouter);

// Issue reporting routes
app.use('/api/issues', issueRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
