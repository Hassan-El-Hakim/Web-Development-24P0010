import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import postRouter from './routes/postRouter.js';

const app = express();
const PORT = 3000;

// paste your MongoDB Atlas connection string here
const MONGO_URI =
  process.env.MONGO_URI ||
  'mongodb+srv://enghassanelhakim_db_user:ucHWBRcpHevxFqSQ@cluster0.xnqumcp.mongodb.net/';

app.use(cors());
app.use(express.json());

// all /posts routes live in the router
app.use('/posts', postRouter);

// error handler
app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ message: 'Something went wrong' });
});

const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Successful Connection to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

startServer();