import mongoose from 'mongoose';
import app from './app.js';
const port = process.env.PORT || 5000;
async function start() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('Set MONGO_URI first');
  await mongoose.connect(uri);
  app.listen(port, '0.0.0.0', () => {
    console.log(`API listening on port ${port}`);
  });
}
start().catch(() => {
  console.error('Startup failed. Check MONGO_URI and PORT.');
  process.exit(1);
});