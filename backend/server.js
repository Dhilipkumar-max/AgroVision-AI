import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import farmRoutes from './routes/farmRoutes.js';
import fieldRoutes from './routes/fieldRoutes.js';
import marketplaceRoutes from './routes/marketplaceRoutes.js';
import assistantRoutes from './routes/assistantRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import './config/sqliteDb.js'; // Initialize SQLite connection

dotenv.config();

// Connect to Database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/farms', farmRoutes);
app.use('/api/v1/fields', fieldRoutes);
app.use('/api/v1/marketplace', marketplaceRoutes);
app.use('/api/v1/voice', assistantRoutes);
app.use('/api/v1/chat', chatRoutes);

// Basic health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'healthy', service: 'AgroVision Backend API' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
