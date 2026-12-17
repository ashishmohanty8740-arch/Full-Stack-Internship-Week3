const router=require('express').Router();
const {register,login}=require('../controllers/authController');
const {rateLimit}=require('express-rate-limit');
router.use(rateLimit({windowMs:15*60*1000,limit:40,standardHeaders:true,legacyHeaders:false,message:{message:'Too many attempts. Try again later.'}}));
router.post('/register',register); router.post('/login',login);
module.exports=router;
