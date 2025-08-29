import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import itemRoutes from './routes/items.routes';
import './utils/db';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rotas
app.use('/api/items', itemRoutes);

app.get('/health', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

// Middleware de erro
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

export default app;
