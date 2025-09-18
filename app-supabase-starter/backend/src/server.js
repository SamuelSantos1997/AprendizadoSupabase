import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import authMiddleware from './middleware/auth.js';
import placesRouter from './routes/places.js';
import profileRouter from './routes/profile.js';
import rankingRouter from './routes/ranking.js';

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// Health
app.get('/health', (req,res)=> res.json({ ok: true }));

// Routers (JWT do Supabase obrigatório)
app.use('/api/places', authMiddleware, placesRouter);
app.use('/api/profile', authMiddleware, profileRouter);
app.use('/api/ranking', authMiddleware, rankingRouter);

const port = process.env.PORT || 5173;
app.listen(port, () => console.log('API ligada na porta', port));