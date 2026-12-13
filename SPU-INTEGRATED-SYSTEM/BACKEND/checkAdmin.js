
const db = require('./config/database');

try {
    const admins = db.prepare(`
        SELECT id, full_name, email, role, department
        FROM staff
        WHERE role = 'admin'
    `).all();

    console.table(admins);

    if (admins.length === 0) {
        console.log('No administrator account was found.');
    }
} catch (error) {
    console.error(error.message);
} finally {
    db.close();
}
