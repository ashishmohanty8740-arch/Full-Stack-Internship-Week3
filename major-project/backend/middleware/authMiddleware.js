const jwt = require('jsonwebtoken');
module.exports = (req,res,next) => {
  try {
    const header = req.headers.authorization || '';
    if(!header.startsWith('Bearer ')) throw Error();
    const payload = jwt.verify(header.slice(7),process.env.JWT_SECRET,{algorithms:['HS256']});
    if(!/^[a-f0-9]{24}$/i.test(payload.sub)) throw Error();
    req.userId=payload.sub; next();
  } catch { res.status(401).json({message:'Please log in again.'}); }
};
