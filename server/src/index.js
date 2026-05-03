import express from 'express';import cors from 'cors';import dotenv from 'dotenv';import {connectDB} from './config/db.js';
import authRoutes from './routes/authRoutes.js';import bookingRoutes from './routes/bookingRoutes.js';import paymentRoutes from './routes/paymentRoutes.js';import analyticsRoutes from './routes/analyticsRoutes.js';
dotenv.config(); const app=express(); app.use(cors()); app.use(express.json());
app.get('/health',(_req,res)=>res.json({status:'ok'}));
app.use('/api/auth',authRoutes);app.use('/api/bookings',bookingRoutes);app.use('/api/payments',paymentRoutes);app.use('/api/analytics',analyticsRoutes);
const port=process.env.PORT||5000; connectDB(process.env.MONGO_URI).then(()=>app.listen(port,()=>console.log(`Server on ${port}`)));
