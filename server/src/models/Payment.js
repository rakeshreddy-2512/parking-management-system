import mongoose from 'mongoose';
const PaymentSchema=new mongoose.Schema({booking:{type:mongoose.Schema.Types.ObjectId,ref:'Booking'},amount:Number,method:String,status:{type:String,default:'pending'},paidAt:Date},{timestamps:true});
export default mongoose.model('Payment',PaymentSchema);
