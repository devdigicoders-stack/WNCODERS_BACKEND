const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const ClientLogo = require('./models/ClientLogo');

const sourceDir = path.join(__dirname, '..', 'wncoders', 'public', 'WNCoderalllogo');
const uploadsDir = path.join(__dirname, 'uploads');

async function seed() {
  try {
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // 1. Copy all 33 logos to uploads directory
    console.log('Copying logo files to uploads...');
    for (let i = 1; i <= 33; i++) {
      const srcFile = path.join(sourceDir, `${i}.png`);
      const destFile = path.join(uploadsDir, `${i}.png`);
      if (fs.existsSync(srcFile)) {
        fs.copyFileSync(srcFile, destFile);
      } else {
        console.warn(`File not found: ${srcFile}`);
      }
    }
    console.log('Files copied successfully.');

    // 2. Connect to MongoDB
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/wncoders';
    console.log(`Connecting to MongoDB: ${mongoUri}`);
    await mongoose.connect(mongoUri);

    // 3. Clear existing client logos
    console.log('Clearing existing client logos...');
    await ClientLogo.deleteMany({});

    // 4. Insert all 33 logos (insert from 33 down to 1 so createdAt: -1 sorts 1..33)
    const logoDocs = [];
    for (let i = 33; i >= 1; i--) {
      logoDocs.push({
        name: `Client ${i}`,
        imageUrl: `/uploads/${i}.png`,
        createdAt: new Date(Date.now() - (33 - i) * 1000),
      });
    }

    await ClientLogo.insertMany(logoDocs);
    console.log(`Inserted ${logoDocs.length} client logos into database.`);

    const count = await ClientLogo.countDocuments();
    console.log(`Total ClientLogos in DB: ${count}`);

    await mongoose.disconnect();
    console.log('Seeding completed successfully!');
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seed();
