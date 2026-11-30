const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Review = require('../models/Review');

const reviewsData = [
  {
    name: "Mohammed Al-Kuwari",
    email: "m.alkuwari@qatarholdings.qa",
    rating: 5,
    comment: "WNCoders engineered our enterprise web portal with Arabic RTL localization and Qatar payment gateway integration. Delivered on time with exceptional speed and security.",
    status: "Approved"
  },
  {
    name: "Dr. Fatima Al-Sulaiti",
    email: "fatima@dohahealth.qa",
    rating: 5,
    comment: "The patient management mobile app built by WNCoders has transformed our clinic workflow in Doha. Seamless booking, instant push notifications, and super intuitive UI.",
    status: "Approved"
  },
  {
    name: "Tariq Mansoor",
    email: "tariq@gulflogistics.qa",
    rating: 5,
    comment: "Outstanding custom fleet tracking ERP. WNCoders understood our logistics requirements across Qatar and delivered an automated dashboard that saved us hundreds of man-hours.",
    status: "Approved"
  },
  {
    name: "Sarah Jenkins",
    email: "sarah.j@techflow.com",
    rating: 5,
    comment: "WNCoders transformed our ideas into a beautiful, scalable web application. Their team is exceptionally talented, responsive, and adheres to strict code quality standards.",
    status: "Approved"
  },
  {
    name: "Rashid Al-Thani",
    email: "rashid@westbayholdings.qa",
    rating: 5,
    comment: "Best software development agency in Qatar. Their Next.js implementation gave our corporate real estate portal sub-second loading times and boosted our Google rankings.",
    status: "Approved"
  },
  {
    name: "Michael Chen",
    email: "m.chen@healthsync.io",
    rating: 5,
    comment: "The iOS and Android mobile app they developed for us in Doha exceeded all expectations. Smooth 60fps animations, rock-solid backend, and completed ahead of schedule.",
    status: "Approved"
  },
  {
    name: "Ahmad Al-Baker",
    email: "ahmad@lusailproperties.qa",
    rating: 4,
    comment: "Very professional web design team. They delivered our luxury real estate portal with virtual 360 tour integrations and high conversion landing pages.",
    status: "Approved"
  },
  {
    name: "Emily Rodriguez",
    email: "e.rodriguez@fincorp.qa",
    rating: 5,
    comment: "Their cloud infrastructure & DevOps solutions reduced our monthly AWS hosting costs by 40% while achieving 99.99% uptime during peak business traffic in Doha.",
    status: "Approved"
  },
  {
    name: "Nasser Al-Hajri",
    email: "nasser@qatarretailgroup.qa",
    rating: 5,
    comment: "Our eCommerce sales jumped by 140% after WNCoders redesigned our online store with Apple Pay and QPay checkout. Flawless execution and post-launch support.",
    status: "Approved"
  },
  {
    name: "David Smith",
    email: "d.smith@retailplus.com",
    rating: 4,
    comment: "The UI/UX revamp and mobile responsiveness done by WNCoders helped our brand stand out in the GCC retail market. Highly dependable tech partner.",
    status: "Approved"
  },
  {
    name: "Kareem El-Sayed",
    email: "kareem@dohamarketing.qa",
    rating: 5,
    comment: "WNCoders handled our complete SEO and web restructuring. Within 3 months, our keywords ranked on page 1 of Google Qatar, driving high-ticket organic leads daily.",
    status: "Approved"
  },
  {
    name: "Priya Sharma",
    email: "priya@edutech-solutions.qa",
    rating: 5,
    comment: "Communication was seamless and transparent from sprint 1. The custom LMS portal they built supports thousands of concurrent students across Qatar flawlessly.",
    status: "Approved"
  },
  {
    name: "Hamad Al-Marri",
    email: "hamad@almarritrading.qa",
    rating: 5,
    comment: "Great experience working with Vivek and the WNCoders development team. High level of technical expertise, honest consulting, and clean modern code.",
    status: "Approved"
  },
  {
    name: "James Wilson",
    email: "j.wilson@logisticshub.com",
    rating: 4,
    comment: "They built a custom internal inventory dashboard that replaced our messy Excel spreadsheets. The automation features alone paid for the project in 2 months.",
    status: "Approved"
  },
  {
    name: "Amina Qureshi",
    email: "amina@boutiquefashion.qa",
    rating: 5,
    comment: "Super chic and lightning fast e-commerce platform! Our customers love the instant mobile checkout and WhatsApp order confirmation notifications.",
    status: "Approved"
  },
  {
    name: "Khalid Al-Nuaimi",
    email: "khalid@nuaimicontracting.qa",
    rating: 5,
    comment: "WNCoders created an end-to-end procurement and construction site management system for our teams. Robust, user-friendly, and very reliable.",
    status: "Approved"
  },
  {
    name: "Robert Taylor",
    email: "robert@taylorconsulting.qa",
    rating: 5,
    comment: "Top-tier engineering team in Doha. If you need bespoke enterprise software or cloud migration with zero downtime, WNCoders is the company to hire.",
    status: "Approved"
  },
  {
    name: "Maryam Al-Kuwari",
    email: "maryam@creativehub.qa",
    rating: 4,
    comment: "Impressive design sensibilities and strong frontend skills. The animation and micro-interactions on our agency site receive compliments from clients every day.",
    status: "Approved"
  },
  {
    name: "Zaid Al-Ansari",
    email: "zaid@ansariautomotive.qa",
    rating: 5,
    comment: "They developed our vehicle service booking app with automated SMS reminders and online payments. Customer retention has increased significantly.",
    status: "Approved"
  },
  {
    name: "Lucas Meyer",
    email: "lucas@globalventure.qa",
    rating: 5,
    comment: "WNCoders operates at the standard of Silicon Valley engineering agencies right here in Doha, Qatar. Exceptional speed, communication, and technical depth.",
    status: "Approved"
  }
];

async function seedReviews() {
  try {
    console.log("Connecting to MongoDB...");
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to: ${conn.connection.host}`);

    let count = 0;
    for (const r of reviewsData) {
      await Review.findOneAndUpdate(
        { email: r.email },
        r,
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      count++;
      console.log(`[+] Added/Updated review (${r.rating}★): ${r.name}`);
    }

    console.log(`\nSuccessfully saved ${count} approved client reviews in MongoDB Atlas!`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding reviews:", error);
    process.exit(1);
  }
}

seedReviews();
