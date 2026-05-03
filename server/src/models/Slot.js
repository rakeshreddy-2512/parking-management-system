import mongoose from 'mongoose';
const SlotSchema=new mongoose.Schema({code:{type:String,unique:true},status:{type:String,enum:['free','booked','occupied'],default:'free'},level:String},{timestamps:true});
export default mongoose.model('Slot',SlotSchema);
