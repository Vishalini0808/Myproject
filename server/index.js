import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/userRouters.js';
import { protect } from './middleware/authMiddleware.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/api/profile', protect, (req, res) => {
  res.json({ message: 'Protected profile route', user: req.user });
});

app.get('/', (req, res) => res.send('API is running'));

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
