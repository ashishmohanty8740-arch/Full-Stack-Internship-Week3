require('dotenv').config();
const express=require('express');
const cors=require('cors');
const connectDB=require('./config/db');
const app=express();
app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5175'}));
app.use(express.json({limit:'32kb'}));
app.get('/',(req,res)=>res.send('Task Manager API is running'));
app.use('/api/auth',require('./routes/authRoutes'));
app.use('/api/tasks',require('./routes/taskRoutes'));
app.use((req,res)=>res.status(404).json({message:'Route not found.'}));
app.use((err,req,res,next)=>{console.error(err.message);res.status(err.status===400?400:500).json({message:err.status===400?'Invalid request.':'Server error.'});});
async function start(){
  if(!process.env.MONGO_URI || !process.env.JWT_SECRET || process.env.JWT_SECRET.length<32 || process.env.JWT_SECRET.startsWith('replace_')) throw Error('Configure MONGO_URI and a random JWT_SECRET in .env');
  await connectDB(); await require('./models/User').init();
  console.log('MongoDB connected successfully');
  app.listen(process.env.PORT||5002,()=>console.log('Server running on port '+(process.env.PORT||5002)));
}
start().catch(err=>{console.error('Startup failed:',err.message);process.exit(1);});
