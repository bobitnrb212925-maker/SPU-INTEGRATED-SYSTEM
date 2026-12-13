
const db = require('./config/database');

try {
    const oldEmail = 'bobitnrb212925@spu.ac.ke';
    const newEmail = 'systemadm@spu.ac.ke';

    const admin = db.prepare(`
        SELECT id, full_name, email
        FROM staff
        WHERE role = 'admin'
        AND lower(email) = lower(?)
    `).get(oldEmail);

    if (!admin) {
        console.log('Administrator account not found.');
        process.exitCode = 1;
    } else {
        const existing = db.prepare(`
            SELECT id FROM staff
            WHERE lower(email) = lower(?)
        `).get(newEmail);

        if (existing) {
            console.log('The new email is already registered.');
        } else {
            db.prepare(`
                UPDATE staff
                SET email = ?
                WHERE id = ?
            `).run(newEmail, admin.id);

            console.log('Administrator email changed successfully.');
            console.log('New email:', newEmail);
            console.log('Password preserved.');
        }
    }
} catch (error) {
    console.error('Update failed:', error.message);
    process.exitCode = 1;
} finally {
    db.close();
}
