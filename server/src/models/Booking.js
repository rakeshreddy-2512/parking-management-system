import mongoose from 'mongoose';
const BookingSchema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User'},slot:{type:mongoose.Schema.Types.ObjectId,ref:'Slot'},vehicleNumber:String,startAt:Date,endAt:Date,entryQR:String,status:{type:String,default:'booked'}},{timestamps:true});
export default mongoose.model('Booking',BookingSchema);
