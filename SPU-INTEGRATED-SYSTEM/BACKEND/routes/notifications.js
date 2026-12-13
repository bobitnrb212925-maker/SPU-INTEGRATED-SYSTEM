const db = require('../config/database');
function notifyRole(role,requestId,message) {
  db.prepare('INSERT INTO notifications(recipient_role,request_id,message) VALUES(?,?,?)').run(role,requestId,message);
}
function notifyStudent(studentId,requestId,message) {
  db.prepare('INSERT INTO notifications(student_id,request_id,message) VALUES(?,?,?)').run(studentId,requestId,message);
}
function list(req,res) {
  const rows = req.user.role==='student'
    ? db.prepare('SELECT * FROM notifications WHERE student_id=? ORDER BY id DESC').all(req.user.id)
    : db.prepare('SELECT * FROM notifications WHERE recipient_role=? ORDER BY id DESC').all(req.user.role);
  res.json({success:true,notifications:rows});
}
function markRead(req,res) {
  const row = db.prepare('SELECT * FROM notifications WHERE id=?').get(Number(req.params.id));
  if (!row) return res.status(404).json({success:false,message:'Notification not found.'});
  const allowed = req.user.role==='student' ? row.student_id===req.user.id : row.recipient_role===req.user.role;
  if (!allowed) return res.status(403).json({success:false,message:'Not authorised.'});
  db.prepare('UPDATE notifications SET is_read=1 WHERE id=?').run(row.id);
  res.json({success:true});
}
module.exports = {list,markRead,notifyRole,notifyStudent};
