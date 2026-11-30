const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (e) {
  console.log('Could not set custom DNS:', e.message);
}

const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '../.env') });
const mongoose = require('mongoose');

const Project = require('../models/Project');
const Blog = require('../models/Blog');
const TeamMember = require('../models/TeamMember');
const Slider = require('../models/Slider');
const ClientLogo = require('../models/ClientLogo');

const sanitizeUrl = (url) => {
  if (!url || typeof url !== 'string') return url;
  // Match http(s)://domain[:port]/uploads/... or /uploads/...
  const match = url.match(/^(?:https?:\/\/[^\/]+)?(\/uploads\/.+)$/i);
  if (match) {
    return match[1];
  }
  // Match without leading slash: http(s)://domain[:port]uploads/... or uploads/...
  const matchNoSlash = url.match(/^(?:https?:\/\/[^\/]+)?\/?(uploads\/.+)$/i);
  if (matchNoSlash) {
    return `/${matchNoSlash[1]}`;
  }
  return url;
};

async function run() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is missing in Backed/.env');
    process.exit(1);
  }

  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB successfully!\n');

    // 1. Projects
    console.log('--- Checking Projects ---');
    const projects = await Project.find({});
    let projectCount = 0;
    for (const p of projects) {
      const cleaned = sanitizeUrl(p.imageUrl);
      if (cleaned !== p.imageUrl) {
        console.log(`[Project] "${p.title}":\n  OLD: ${p.imageUrl}\n  NEW: ${cleaned}`);
        p.imageUrl = cleaned;
        await p.save();
        projectCount++;
      }
    }
    console.log(`Updated ${projectCount} Projects.\n`);

    // 2. Blogs
    console.log('--- Checking Blogs ---');
    const blogs = await Blog.find({});
    let blogCount = 0;
    for (const b of blogs) {
      const cleaned = sanitizeUrl(b.image);
      if (cleaned !== b.image) {
        console.log(`[Blog] "${b.title}":\n  OLD: ${b.image}\n  NEW: ${cleaned}`);
        b.image = cleaned;
        await b.save();
        blogCount++;
      }
    }
    console.log(`Updated ${blogCount} Blogs.\n`);

    // 3. Team Members
    console.log('--- Checking Team Members ---');
    const team = await TeamMember.find({});
    let teamCount = 0;
    for (const t of team) {
      const cleaned = sanitizeUrl(t.imageUrl);
      if (cleaned !== t.imageUrl) {
        console.log(`[TeamMember] "${t.name}":\n  OLD: ${t.imageUrl}\n  NEW: ${cleaned}`);
        t.imageUrl = cleaned;
        await t.save();
        teamCount++;
      }
    }
    console.log(`Updated ${teamCount} Team Members.\n`);

    // 4. Sliders
    console.log('--- Checking Sliders ---');
    const sliders = await Slider.find({});
    let sliderCount = 0;
    for (const s of sliders) {
      const cleaned = sanitizeUrl(s.imageUrl);
      if (cleaned !== s.imageUrl) {
        console.log(`[Slider] "${s.title}":\n  OLD: ${s.imageUrl}\n  NEW: ${cleaned}`);
        s.imageUrl = cleaned;
        await s.save();
        sliderCount++;
      }
    }
    console.log(`Updated ${sliderCount} Sliders.\n`);

    // 5. Client Logos
    console.log('--- Checking Client Logos ---');
    const logos = await ClientLogo.find({});
    let logoCount = 0;
    for (const l of logos) {
      const cleaned = sanitizeUrl(l.imageUrl);
      if (cleaned !== l.imageUrl) {
        console.log(`[ClientLogo] "${l.name}":\n  OLD: ${l.imageUrl}\n  NEW: ${cleaned}`);
        l.imageUrl = cleaned;
        await l.save();
        logoCount++;
      }
    }
    console.log(`Updated ${logoCount} Client Logos.\n`);

    console.log('=== Database Sanitization Completed Successfully! ===');
  } catch (err) {
    console.error('Migration error:', err);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  }
}

run();
