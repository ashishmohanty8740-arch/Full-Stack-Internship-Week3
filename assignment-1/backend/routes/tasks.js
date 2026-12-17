import {Router} from 'express';
import mongoose from 'mongoose';
import Task from '../models/Task.js';
import auth from '../middleware/auth.js';
const router=Router();router.use(auth);
router.get('/',async(req,res)=>res.json(await Task.find({user:req.user}).sort({createdAt:-1})));
function fields(body,create=false){const {title,description,completed}=body||{};const data={};if(create||title!==undefined){if(typeof title!=='string'||!title.trim()||title.length>150)throw Object.assign(Error('Title is required (max 150 characters).'),{status:400});data.title=title.trim();}if(description!==undefined){if(typeof description!=='string'||description.length>1000)throw Object.assign(Error('Invalid description.'),{status:400});data.description=description.trim();}if(completed!==undefined){if(typeof completed!=='boolean')throw Object.assign(Error('Invalid completion status.'),{status:400});data.completed=completed;}return data;}
router.post('/',async(req,res)=>res.status(201).json(await Task.create({...fields(req.body,true),user:req.user})));
router.param('id',(req,res,next,id)=>mongoose.isObjectIdOrHexString(id)?next():res.status(400).json({message:'Invalid task ID.'}));
router.put('/:id',async(req,res)=>{const task=await Task.findOneAndUpdate({_id:req.params.id,user:req.user},{$set:fields(req.body)},{new:true,runValidators:true});if(!task)return res.status(404).json({message:'Task not found.'});res.json(task);});
router.delete('/:id',async(req,res)=>{const task=await Task.findOneAndDelete({_id:req.params.id,user:req.user});if(!task)return res.status(404).json({message:'Task not found.'});res.json({message:'Deleted.'});});
export default router;
