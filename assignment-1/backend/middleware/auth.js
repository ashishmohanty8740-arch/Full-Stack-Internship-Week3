import jwt from 'jsonwebtoken';
export default function auth(req,res,next){try{const [scheme,token]= (req.headers.authorization||'').split(' ');if(scheme!=='Bearer'||!token)throw Error();req.user=jwt.verify(token,process.env.JWT_SECRET,{algorithms:['HS256']}).sub;if(!req.user)throw Error();next();}catch{res.status(401).json({message:'Please log in again.'});}}
