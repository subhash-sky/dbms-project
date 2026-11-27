/**
 * Set ADMIN_PASSWORD in backend/.env, then run this once after importing schema.sql.
 * Usage: node seed-admin.js
 */
require('dotenv').config();
const adminPassword = process.env.ADMIN_PASSWORD;

if (!adminPassword) {
  console.error('❌ ADMIN_PASSWORD is required. Set it in backend/.env before running this script.');
  process.exit(1);
}

const db     = require('./config/db');
const bcrypt = require('bcryptjs');

(async () => {
  try {
    const hash = await bcrypt.hash(adminPassword, 10);
    const [result] = await db.execute(
      `UPDATE officers SET password_hash = ? WHERE badge_number = 'ADMIN001'`,
      [hash]
    );
    if (result.affectedRows > 0) {
      console.log('✅ Admin password set successfully.');
    } else {
      console.log('⚠️  No officer with badge ADMIN001 found. Make sure schema.sql was imported.');
    }
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
})();
