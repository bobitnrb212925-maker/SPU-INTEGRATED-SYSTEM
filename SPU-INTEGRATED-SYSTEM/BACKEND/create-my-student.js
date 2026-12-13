const bcrypt = require('bcryptjs');
const db = require('./config/database');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Create your student password (minimum 9 characters): ', (password) => {
    try {
        if (password.length < 9) {
            console.log('Password must be at least 9 characters.');
            return;
        }

        const result = db.prepare(`
            INSERT INTO students
            (full_name, email, registration_number, password, programme, department)
            VALUES (?, ?, ?, ?, ?, ?)
        `).run(
            'Mitchelle Mugeni',
            'bobitnrb212925@spu.ac.ke',
            'bobitnrb212925',
            bcrypt.hashSync(password, 12),
            'Bachelor of Business and Information Technology',
            'School of Communication and Computer Studies'
        );

        console.log('Student account created successfully. ID:', result.lastInsertRowid);
    } catch (error) {
        console.log('Could not create account:', error.message);
    } finally {
        rl.close();
        db.close();
    }
});