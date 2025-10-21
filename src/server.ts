import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import { initDb } from './models';
import authRoutes from './routes/authRoutes';

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;

initDb()
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('❌ Error DB:', err);
    process.exit(1);
  });


app.use('/auth', authRoutes);
