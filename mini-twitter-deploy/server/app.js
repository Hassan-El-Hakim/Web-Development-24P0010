import express from 'express';
import cors from 'cors';
import postRouter from './routes/postRouter.js';
const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});
app.use('/posts', postRouter);
app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ message: 'Something went wrong' });
});
export default app;