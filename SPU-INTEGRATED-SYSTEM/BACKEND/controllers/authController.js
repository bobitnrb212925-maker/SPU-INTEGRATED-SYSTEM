const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const {SECRET} = require('../middleware/auth');

function login(req,res) {
  const email = String(req.body.email || '').trim();
  const password = String(req.body.password || '');
  const role = String(req.body.role || '').trim().toLowerCase();
  if (!email || !password || !role) return res.status(400).json({success:false,message:'Enter your login details.'});
  const isStudent = role === 'student';
  if (!isStudent && !['admin','hod','dean','registrar'].includes(role))
    return res.status(400).json({success:false,message:'Choose a valid account type.'});
  const row = isStudent
    ? db.prepare('SELECT * FROM students WHERE lower(email)=lower(?) OR upper(registration_number)=upper(?)').get(email,email)
    : db.prepare('SELECT * FROM staff WHERE lower(email)=lower(?) AND role=?').get(email,role);
  if (!row || !bcrypt.compareSync(password,row.password))
    return res.status(401).json({success:false,message:'Invalid login details.'});
  const user = isStudent
    ? {id:row.id,full_name:row.full_name,email:row.email,role:'student',registration_number:row.registration_number,programme:row.programme,department:row.department}
    : {id:row.id,full_name:row.full_name,email:row.email,role:row.role,department:row.department};
  const token = jwt.sign(user,SECRET,{expiresIn:'12h'});
  res.json({success:true,message:'Login successful.',token,staff:user});
}
function me(req,res) { res.json({success:true,staff:req.user}); }
module.exports = {login,me};
