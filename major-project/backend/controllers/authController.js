const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const session = user => ({token:jwt.sign({sub:String(user._id)},process.env.JWT_SECRET,{expiresIn:'1d',algorithm:'HS256'}),user:{id:user._id,name:user.name,email:user.email}});
exports.register = async (req,res) => {
  const {name,email,password} = req.body || {};
  if(typeof name !== 'string' || !name.trim() || name.trim().length>100 || typeof email !== 'string' || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || typeof password !== 'string' || password.length<8 || Buffer.byteLength(password)>72) return res.status(400).json({message:'Enter a valid name, email and password (8–72 bytes).'});
  try {
    const user = await User.create({name:name.trim(),email:email.trim().toLowerCase(),password:await bcrypt.hash(password,12)});
    res.status(201).json(session(user));
  } catch(err) { if(err.code===11000) return res.status(409).json({message:'Email already registered.'}); throw err; }
};
exports.login = async (req,res) => {
  const {email,password} = req.body || {};
  if(typeof email!=='string'||typeof password!=='string'||Buffer.byteLength(password)>72) return res.status(400).json({message:'Invalid credentials.'});
  const user = await User.findOne({email:email.trim().toLowerCase()}).select('+password');
  if(!user || !await bcrypt.compare(password,user.password)) return res.status(401).json({message:'Invalid email or password.'});
  res.json(session(user));
};
