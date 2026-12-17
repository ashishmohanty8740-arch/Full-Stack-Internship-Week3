import {Router} from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const router=Router();
const session=user=>({token:jwt.sign({sub:String(user._id)},process.env.JWT_SECRET,{expiresIn:'1h',algorithm:'HS256'}),user:{id:user._id,name:user.name,email:user.email}});
router.post('/register',async(req,res)=>{const {name,email,password}=req.body||{};if(typeof name!=='string'||!name.trim()||name.length>100||typeof email!=='string'||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())||typeof password!=='string'||password.length<6||Buffer.byteLength(password)>72)return res.status(400).json({message:'Enter a valid name, email and password (6–72 bytes).'});const normalized=email.trim().toLowerCase();if(await User.exists({email:normalized}))return res.status(409).json({message:'Email already registered.'});const user=await User.create({name:name.trim(),email:normalized,password:await bcrypt.hash(password,12)});res.status(201).json(session(user));});
router.post('/login',async(req,res)=>{const {email,password}=req.body||{};if(typeof email!=='string'||typeof password!=='string'||Buffer.byteLength(password)>72)return res.status(400).json({message:'Invalid input.'});const user=await User.findOne({email:email.trim().toLowerCase()});if(!user||!await bcrypt.compare(password,user.password))return res.status(401).json({message:'Incorrect email or password.'});res.json(session(user));});
export default router;
