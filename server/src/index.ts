import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import type { ApiHealthResponse } from '@safestride/shared';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const app = express();
const port = Number(process.env.PORT ?? 5000);
const clientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173';

app.use(
  cors({
    origin: clientOrigin,
    credentials: true,
  }),
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  const payload: ApiHealthResponse = {
    status: 'ok',
    service: 'safestride-server',
    timestamp: new Date().toISOString(),
  };
  res.json(payload);
});

app.listen(port, () => {
  console.log(`SafeStride server listening on http://localhost:${port}`);
});
