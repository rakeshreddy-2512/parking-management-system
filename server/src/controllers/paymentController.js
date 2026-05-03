import Payment from '../models/Payment.js';
export const createPayment=async(req,res)=>{const payment=await Payment.create(req.body); res.status(201).json(payment);};
export const listPayments=async(req,res)=>{res.json(await Payment.find().populate('booking'));};
