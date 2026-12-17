import mongoose from 'mongoose';
export default mongoose.model('Task',new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},title:{type:String,required:true,maxlength:150},description:{type:String,default:'',maxlength:1000},completed:{type:Boolean,default:false}},{timestamps:true}));
