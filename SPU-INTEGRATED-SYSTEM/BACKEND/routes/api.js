const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const requests = require('../controllers/requestController');
const notifications = require('./notifications');
const {authenticate,allowRoles} = require('../middleware/auth');
const db = require('../config/database');

router.post('/auth/login',auth.login);
router.get('/auth/me',authenticate,auth.me);
router.get('/requests',authenticate,requests.list);
router.get('/requests/stats',authenticate,requests.stats);
router.post('/requests',authenticate,requests.create);
router.post('/requests/:id/decision',authenticate,allowRoles('admin','hod','dean','registrar'),requests.decide);
router.get('/notifications',authenticate,notifications.list);
router.patch('/notifications/:id/read',authenticate,notifications.markRead);
router.post('/students',authenticate,allowRoles('admin'),(req,res)=>{
  const bcrypt=require('bcryptjs');
  const {full_name,email,registration_number,password,programme,department}=req.body;
  if(!full_name||!email||!registration_number||!password)
    return res.status(400).json({success:false,message:'Name, email, registration number and password are required.'});
  if(String(password).length<9) return res.status(400).json({success:false,message:'Password must be at least 9 characters.'});
  try {
    const result=db.prepare('INSERT INTO students(full_name,email,registration_number,password,programme,department) VALUES(?,?,?,?,?,?)')
      .run(full_name.trim(),email.trim(),registration_number.trim(),bcrypt.hashSync(password,12),programme||null,department||null);
    res.status(201).json({success:true,studentId:result.lastInsertRowid});
  } catch(e) { res.status(400).json({success:false,message:'Could not create student. Check whether the email or registration number already exists.'}); }
});
router.get('/users',authenticate,allowRoles('admin'),(req,res)=>{
  const staff=db.prepare('SELECT id,full_name,email,role,department,created_at FROM staff ORDER BY id').all();
  res.json({success:true,users:staff});
});
router.post('/users',authenticate,allowRoles('admin'),(req,res)=>{
  const bcrypt=require('bcryptjs');
  const {full_name,email,role,department,password}=req.body;
  if(!full_name||!email||!password||!['admin','hod','dean','registrar'].includes(role))
    return res.status(400).json({success:false,message:'Name, email, role and password are required.'});
  if(String(password).length<9) return res.status(400).json({success:false,message:'Password must be at least 9 characters.'});
  try {
    const result=db.prepare('INSERT INTO staff(full_name,email,role,department,password) VALUES(?,?,?,?,?)')
      .run(full_name.trim(),email.trim(),role,department||null,bcrypt.hashSync(password,12));
    res.status(201).json({success:true,userId:result.lastInsertRowid});
  } catch(e) { res.status(400).json({success:false,message:'Could not create user. Check whether the email already exists.'}); }
});
module.exports = router;
