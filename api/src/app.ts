import express from 'express';
import cors from 'cors';
import productsRouter from './routes/products';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(express.json());

const origin = process.env.CORS_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use('/api/products', productsRouter);

// Error handler always last
app.use(errorHandler);

export default app;
