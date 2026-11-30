const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Category = require('../models/Category');

const newCategories = [
  {
    name: 'Graphic Design',
    slug: 'graphic-design',
    description: 'Branding, corporate identity, logo design, brochures and graphics solutions in Qatar',
  },
  {
    name: 'Other',
    slug: 'other',
    description: 'Miscellaneous custom projects and specialized tech solutions',
  },
];

async function seedCategories() {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      console.error('MONGO_URI is not defined in .env');
      process.exit(1);
    }

    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB successfully.');

    for (const cat of newCategories) {
      const existing = await Category.findOne({ slug: cat.slug });
      if (existing) {
        console.log(`Category "${cat.name}" already exists (${existing._id}).`);
      } else {
        const created = await Category.create(cat);
        console.log(`Created Category: "${created.name}" (ID: ${created._id})`);
      }
    }

    const allCategories = await Category.find({}).sort({ createdAt: -1 });
    console.log('Current Total Categories in Database:', allCategories.length);
    allCategories.forEach((c) => console.log(`- ${c.name} (${c.slug}) [${c._id}]`));

    process.exit(0);
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
}

seedCategories();
