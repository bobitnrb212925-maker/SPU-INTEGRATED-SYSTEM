
function stats(req,res) {
  let rows;

  if (req.user.role === 'student') {
    rows = db.prepare(
      'SELECT status, current_stage FROM academic_requests WHERE student_id=?'
    ).all(req.user.id);

  } else if (req.user.role === 'admin') {
    rows = db.prepare(
      'SELECT status, current_stage FROM academic_requests'
    ).all();

  } else {
    rows = db.prepare(
      'SELECT status, current_stage FROM academic_requests WHERE current_stage=?'
    ).all(req.user.role);
  }

  const pending = rows.filter(x =>
    String(x.status || '').toLowerCase().includes('pending') &&
    (req.user.role === 'admin'
      ? x.current_stage === 'admin'
      : true)
  ).length;

  res.json({
    success: true,
    stats: {
      total: rows.length,
      pending,
      approved: rows.filter(x => x.status === 'Approved').length,
      rejected: rows.filter(x => x.status === 'Rejected').length
    }
  });
}
