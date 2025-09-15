import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.js';
import productRoutes from './routes/product.js';
import salesRoutes from './routes/sales.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/sales', salesRoutes);

app.listen(2000, '192.168.0.102', () => {
  console.log('🚀 Server running at http://192.168.0.102:2000');
});
