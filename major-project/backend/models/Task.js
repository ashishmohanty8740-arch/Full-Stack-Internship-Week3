const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  user: {type:mongoose.Schema.Types.ObjectId, ref:'User', required:true},
  title: {type:String, required:true, trim:true, maxlength:120},
  description: {type:String, trim:true, maxlength:1000, default:''},
  status: {type:String, enum:['Pending','In progress','Completed'], default:'Pending'},
  priority: {type:String, enum:['Low','Medium','High'], default:'Medium'},
  dueDate: {type:String, default:null}
}, {timestamps:true});
schema.index({user:1, createdAt:-1});
module.exports = mongoose.model('Task', schema);
