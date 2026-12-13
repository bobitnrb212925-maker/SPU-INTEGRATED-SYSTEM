const bcrypt = require('bcryptjs');
const db = require('../config/database');

try {
    const existing = db.prepare(
        'SELECT id FROM staff WHERE lower(email) = lower(?)'
    ).get('admin@spu.ac.ke');

    if (!existing) {
        db.prepare(
            `INSERT INTO staff
            (full_name, email, role, department, password)
            VALUES (?, ?, ?, ?, ?)`
        ).run(
            'System Administrator',
            'admin@spu.ac.ke',
            'admin',
            'Administration',
            bcrypt.hashSync('ChangeMe@SPU2026', 12)
        );

        console.log('Initial administrator created.');
    } else {
        console.log('Administrator already exists; no changes made.');
    }

    console.log('Setup complete.');
} catch (error) {
    console.error('Setup failed:', error.message);
    process.exitCode = 1;
} finally {
    db.close();
}