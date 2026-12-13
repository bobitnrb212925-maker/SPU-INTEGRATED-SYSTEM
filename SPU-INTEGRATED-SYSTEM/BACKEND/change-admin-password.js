const readline = require('node:readline/promises');
const bcrypt = require('bcryptjs');
const db = require('./config/database');

async function main() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    try {
        const password = await rl.question('Enter new admin password (minimum 9 characters): ');

        if (password.length < 9) {
            console.log('Password must be at least 9 characters.');
            return;
        }

        const result = db.prepare(
            "UPDATE staff SET password = ? WHERE id = 1 AND role = 'admin'"
        ).run(bcrypt.hashSync(password, 12));

        console.log(result.changes === 1
            ? 'Administrator password updated successfully!'
            : 'No administrator account was changed.');

    } finally {
        rl.close();
        db.close();
    }
}

main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});