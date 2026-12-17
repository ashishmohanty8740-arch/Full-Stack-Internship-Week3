const Task = require('../models/Task');
const validId = id => /^[a-f0-9]{24}$/i.test(id);
function validate(body) {
  const {title,description='',status='Pending',priority='Medium',dueDate=null} = body || {};
  if(typeof title!=='string'||!title.trim()||title.trim().length>120||typeof description!=='string'||description.length>1000||!['Pending','In progress','Completed'].includes(status)||!['Low','Medium','High'].includes(priority)) return null;
  if(dueDate!==null && dueDate!=='' && (typeof dueDate!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)||!Number.isFinite(Date.parse(dueDate))||new Date(dueDate).toISOString().slice(0,10)!==dueDate)) return null;
  return {title:title.trim(),description:description.trim(),status,priority,dueDate:dueDate||null};
}
exports.list = async (req,res) => {
  const filter={user:req.userId};
  if(['Pending','In progress','Completed'].includes(req.query.status)) filter.status=req.query.status;
  if(['Low','Medium','High'].includes(req.query.priority)) filter.priority=req.query.priority;
  res.json(await Task.find(filter).sort({createdAt:-1}));
};
exports.create = async (req,res) => {
  const data=validate(req.body); if(!data) return res.status(400).json({message:'Invalid task details.'});
  res.status(201).json(await Task.create({...data,user:req.userId}));
};
exports.update = async (req,res) => {
  if(!validId(req.params.id)) return res.status(400).json({message:'Invalid task ID.'});
  const data=validate(req.body); if(!data) return res.status(400).json({message:'Invalid task details.'});
  const task=await Task.findOneAndUpdate({_id:req.params.id,user:req.userId},data,{new:true,runValidators:true});
  if(!task) return res.status(404).json({message:'Task not found.'}); res.json(task);
};
exports.remove = async (req,res) => {
  if(!validId(req.params.id)) return res.status(400).json({message:'Invalid task ID.'});
  const task=await Task.findOneAndDelete({_id:req.params.id,user:req.userId});
  if(!task) return res.status(404).json({message:'Task not found.'}); res.status(204).end();
};
