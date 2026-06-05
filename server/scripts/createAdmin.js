/**
 * Run this script once to create an admin user:
 *   node scripts/createAdmin.js
 *
 * Or to promote an existing user to admin:
 *   node scripts/createAdmin.js --promote existing@email.com
 */

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');

const ADMIN = {
  name: 'Admin',
  email: 'admin@techzone.com',
  password: 'admin123',
};

async function main() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techzone');
  console.log('Connected to MongoDB');

  const args = process.argv.slice(2);

  // --promote mode: make an existing user admin
  if (args[0] === '--promote' && args[1]) {
    const email = args[1];
    const user = await User.findOneAndUpdate(
      { email },
      { isAdmin: true },
      { new: true }
    );
    if (!user) {
      console.error(`No user found with email: ${email}`);
    } else {
      console.log(`✅ Promoted ${user.name} (${user.email}) to admin`);
    }
    await mongoose.disconnect();
    return;
  }

  // Create new admin user
  const existing = await User.findOne({ email: ADMIN.email });
  if (existing) {
    // Just make sure they're admin
    existing.isAdmin = true;
    await existing.save();
    console.log(`✅ Existing user ${ADMIN.email} is now admin`);
  } else {
    const hashed = await bcrypt.hash(ADMIN.password, 12);
    await User.create({
      name: ADMIN.name,
      email: ADMIN.email,
      password: hashed,
      isAdmin: true,
    });
    console.log(`✅ Admin user created:`);
    console.log(`   Email:    ${ADMIN.email}`);
    console.log(`   Password: ${ADMIN.password}`);
    console.log(`   ⚠️  Change the password after first login!`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
