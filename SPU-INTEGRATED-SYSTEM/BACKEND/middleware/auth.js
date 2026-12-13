const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'SPU-DEV-CHANGE-THIS-SECRET-2026';
function authenticate(req,res,next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return res.status(401).json({success:false,message:'Please sign in again.'});
  try { req.user = jwt.verify(token, SECRET); next(); }
  catch { return res.status(401).json({success:false,message:'Your session has expired. Please sign in again.'}); }
}
function allowRoles(...roles) {
  return (req,res,next) => roles.includes(req.user.role) ? next() :
    res.status(403).json({success:false,message:'You are not authorised to perform this action.'});
}
module.exports = { authenticate, allowRoles, SECRET };
