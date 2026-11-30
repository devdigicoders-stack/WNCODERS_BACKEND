const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const ClientLogo = require('../models/ClientLogo');

async function cleanOldLogos() {
  try {
    console.log("Connecting to MongoDB...");
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to: ${conn.connection.host}`);

    const allLogos = await ClientLogo.find({});
    console.log(`Total logos currently in DB: ${allLogos.length}`);

    // Old logos are those whose imageUrl does NOT start with '/uploads/WNCoderalllogo/'
    const oldLogos = allLogos.filter(l => !l.imageUrl.includes('/WNCoderalllogo/'));
    console.log(`Found ${oldLogos.length} old logos to remove:`);
    oldLogos.forEach(l => console.log(` - ID: ${l._id}, Name: ${l.name}, URL: ${l.imageUrl}`));

    if (oldLogos.length > 0) {
      const deleteResult = await ClientLogo.deleteMany({
        _id: { $in: oldLogos.map(l => l._id) }
      });
      console.log(`\nDeleted ${deleteResult.deletedCount} old logos successfully!`);
    } else {
      console.log("\nNo old logos found to delete.");
    }

    const remaining = await ClientLogo.countDocuments();
    console.log(`Remaining logos in DB (new WNCoderalllogo only): ${remaining}`);
    process.exit(0);
  } catch (err) {
    console.error("Error cleaning old logos:", err);
    process.exit(1);
  }
}

cleanOldLogos();
