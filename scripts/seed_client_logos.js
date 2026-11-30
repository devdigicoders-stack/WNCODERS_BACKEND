const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const ClientLogo = require('../models/ClientLogo');

const clientNames = [
  "Sparkle Tech", "Noble Group", "DreamTeam Solutions", "MBA International", "Bingo Media",
  "Gulf New Logistics", "Al Rayyan Enterprise", "Doha Digital", "Oasis Trading", "Qatar Horizons",
  "Apex Capital", "Vertex Technologies", "Crescent Global", "Barwa Connect", "Falcon Engineering",
  "Lighthouse Media", "Nexus IT Qatar", "Titan Infrastructure", "Zenith Healthcare", "Solaria Energy",
  "Al Mirqab Group", "Katara Studios", "Lusail Dynamics", "Pearl Advisory", "Skyline Developments",
  "Al Dana Solutions", "Arabian Gulf Consult", "Infinity Ventures", "Prime Retail Qatar", "Vanguard Logistics",
  "Bayan Software", "Sadeem Cloud", "Wafaa Tech"
];

async function seedLogos() {
  try {
    console.log("Connecting to MongoDB...");
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to: ${conn.connection.host}`);

    const logoDir = path.join(__dirname, '..', 'uploads', 'WNCoderalllogo');
    const files = fs.readdirSync(logoDir).filter(f => f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.webp'));
    
    // Sort numerically by filename e.g. 1.png, 2.png, ... 33.png
    files.sort((a, b) => {
      const numA = parseInt(a.replace(/\D/g, ''), 10) || 0;
      const numB = parseInt(b.replace(/\D/g, ''), 10) || 0;
      return numA - numB;
    });

    console.log(`Found ${files.length} logo images to process.`);

    let count = 0;
    for (let i = 0; i < files.length; i++) {
      const filename = files[i];
      const imageUrl = `/uploads/WNCoderalllogo/${filename}`;
      const name = clientNames[i] || `Client Partner ${i + 1}`;

      const res = await ClientLogo.findOneAndUpdate(
        { imageUrl },
        { name, imageUrl },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      count++;
      console.log(`[+] Added/Updated logo #${count}: ${name} (${imageUrl})`);
    }

    console.log(`\nSuccessfully saved ${count} client logos in database!`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding client logos:", error);
    process.exit(1);
  }
}

seedLogos();
