const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Blog = require('../models/Blog');
const Category = require('../models/Category');

const blogs = [
  {
    title: "Top Web Development Company in Qatar: Why WNCoders Leads in 2026",
    slug: "top-web-development-company-in-qatar-wncoders",
    excerpt: "Discover why WNCoders is recognized as Qatar's leading web development company in Doha, delivering fast, scalable, and SEO-optimized digital solutions for growing businesses.",
    category: "Web Development",
    author: "WNCoders Editorial Team",
    readTime: "7 min read",
    image: "/WebDevlopmeet.png",
    tags: ["Web Development Qatar", "Website Design Doha", "WNCoders", "Software Company Qatar", "Full Stack Qatar"],
    faqs: [
      {
        question: "Why should businesses in Qatar choose WNCoders for web development?",
        answer: "WNCoders provides enterprise-grade, modern web development built with Next.js, Node.js, and Cloud native architecture. We deliver bilingual (Arabic & English) high-speed websites with localized payment gateway integration (QPay, CBQ, QNB) and high Google SEO rankings."
      },
      {
        question: "How long does it take to develop a custom corporate website in Doha?",
        answer: "A standard corporate portal takes 2 to 4 weeks, while complex web applications with custom backends and integrations take between 6 to 10 weeks."
      },
      {
        question: "Does WNCoders provide bilingual Arabic and English websites?",
        answer: "Yes, all our websites are designed with full RTL (Right-to-Left) Arabic support alongside English, ensuring optimal UX and localized Qatar SEO."
      }
    ],
    content: `
<h2>The Digital Landscape in Qatar: Why Modern Web Presence is Essential</h2>
<p>Qatar's Vision 2030 has accelerated the shift towards a fully digitized economy. From multinational conglomerates in Lusail to innovative startups in West Bay, businesses in Doha need more than just a digital brochure; they need high-performance web applications that convert visitors into loyal clients.</p>
<p><strong>WNCoders</strong> has established itself as the premier web development agency in Qatar, combining cutting-edge technology stacks (Next.js, React, Node.js, and Python) with deep insights into local market behavior.</p>

<h3>Key Factors That Make WNCoders Qatar's #1 Choice:</h3>
<ul>
  <li><strong>Lightning Fast Speed & Core Web Vitals:</strong> We engineer web architectures that achieve sub-second loading speeds, driving higher customer retention and superior Google search visibility.</li>
  <li><strong>Arabic-First & Bilingual UX:</strong> Seamless Right-to-Left (RTL) Arabic localization paired with international English interfaces.</li>
  <li><strong>Qatar Payment Gateway Integrations:</strong> Direct connectivity with QNB, Commercial Bank of Qatar (CBQ), Doha Bank, and Sadad Qatar payment gateways.</li>
  <li><strong>Enterprise Security Standards:</strong> Strict adherence to Qatar data privacy and cybersecurity standards, preventing vulnerabilities and DDoS attacks.</li>
</ul>

<h3>How Custom Web Solutions Outperform Generic Templates</h3>
<p>Many businesses in Qatar make the mistake of using slow, generic WordPress themes that break after updates and rank poorly on Google Doha. WNCoders builds bespoke, modular web solutions that scale seamlessly as your business expands across Qatar and the GCC.</p>

<p>Ready to upgrade your digital infrastructure? Contact WNCoders at <strong>+974 31175515</strong> or visit our office on B Ring Road, Doha.</p>
`
  },
  {
    title: "Mobile App Development in Qatar: Building Scalable iOS & Android Apps with WNCoders",
    slug: "mobile-app-development-company-qatar-doha",
    excerpt: "Looking for top mobile app developers in Doha, Qatar? Explore how WNCoders crafts native & cross-platform iOS and Android mobile apps designed for Qatar's high-tech consumer base.",
    category: "Mobile App Development",
    author: "WNCoders Tech Team",
    readTime: "8 min read",
    image: "/mobile-app-development-services-wncoders.png",
    tags: ["Mobile App Development Qatar", "iOS App Development Doha", "Android Apps Qatar", "Flutter Developers Qatar", "WNCoders"],
    faqs: [
      {
        question: "What is the cost of developing a mobile application in Qatar?",
        answer: "Mobile app development costs in Qatar range from QAR 15,000 for MVP applications to QAR 45,000+ for enterprise platforms with real-time tracking, AI, and complex backend APIs."
      },
      {
        question: "Which framework is recommended for apps in Qatar: Flutter or React Native?",
        answer: "Flutter and React Native are both excellent cross-platform frameworks. At WNCoders, we recommend Flutter for high-fidelity animations and React Native for apps deeply integrated with existing React web ecosystems."
      },
      {
        question: "Does WNCoders handle App Store and Google Play publishing in Qatar?",
        answer: "Yes, our team manages end-to-end deployment including Apple Developer Program, Google Play Console setup, app store optimization (ASO), and regulatory compliance."
      }
    ],
    content: `
<h2>Qatar's Booming Mobile Economy</h2>
<p>With smartphone penetration exceeding 99% in Qatar, mobile apps are the primary channel through which consumers access banking, food delivery, logistics, healthcare, and retail services. Building a world-class mobile app in Doha requires top engineering standards and an intuitive user interface.</p>

<h3>WNCoders' Mobile Application Expertise</h3>
<p>At <strong>WNCoders</strong>, we specialize in high-performance native (Swift, Kotlin) and hybrid cross-platform (Flutter, React Native) mobile applications tailored for Qatar's diverse demographic.</p>

<ul>
  <li><strong>On-Demand Delivery & Logistics Apps:</strong> Real-time GPS tracking via Google Maps SDK, automated driver allocation, and instant push notifications.</li>
  <li><strong>Fintech & Wallet Solutions:</strong> Biometric authentication (FaceID / Fingerprint), tokenized payment card management, and Qatar Central Bank compliance.</li>
  <li><strong>Healthcare & Booking Platforms:</strong> Telemedicine consultations, doctor appointment scheduling, and patient record management.</li>
</ul>

<h3>Our 5-Stage Mobile Engineering Lifecycle</h3>
<ol>
  <li><strong>Discovery & Prototype:</strong> Wireframing and clickable Figma prototypes crafted specifically for Qatar market trends.</li>
  <li><strong>Backend API Development:</strong> Secure microservices architecture built with Node.js and cloud databases.</li>
  <li><strong>App Development & RTL Integration:</strong> Native performance with Arabic & English bilingual toggle.</li>
  <li><strong>Rigorous QA & Security Testing:</strong> Device fragmentation testing across the latest iPhones and Samsung devices in Qatar.</li>
  <li><strong>Launch & Ongoing Support:</strong> 24/7 SLA maintenance and feature updates.</li>
</ol>
`
  },
  {
    title: "Best SEO Agency in Qatar: How to Rank #1 on Google in Doha with WNCoders",
    slug: "best-seo-agency-in-qatar-rank-number-one-google-doha",
    excerpt: "Dominate search engine rankings in Doha and across Qatar. Discover WNCoders' proven SEO strategies for local Qatar search volume, organic traffic, and business lead generation.",
    category: "SEO & Digital Marketing",
    author: "Vivek Raj",
    readTime: "6 min read",
    image: "/database_api_graphic.jpg",
    tags: ["SEO Qatar", "Best SEO Agency Doha", "Google Ranking Qatar", "Digital Marketing Doha", "WNCoders SEO"],
    faqs: [
      {
        question: "How long does SEO take to show results in Qatar?",
        answer: "With targeted local SEO strategies in Qatar, businesses typically see significant keyword ranking improvements within 60 to 90 days."
      },
      {
        question: "Can WNCoders help rank my website for Arabic keywords in Qatar?",
        answer: "Absolutely. We specialize in bilingual SEO, ensuring your business ranks at the top for both high-intent English and Arabic search terms in Doha."
      },
      {
        question: "What is the difference between Google Ads and organic SEO in Qatar?",
        answer: "Google Ads stop generating traffic the moment you stop paying per click. Organic SEO with WNCoders creates permanent digital equity, bringing continuous inbound leads without ongoing ad spend."
      }
    ],
    content: `
<h2>Why Local SEO in Qatar is the Ultimate Business Growth Engine</h2>
<p>When high-value clients in Qatar look for services—whether it's commercial fit-out in Lusail, legal advisory in Doha, or custom software development—they turn to Google. If your company doesn't appear on Page 1, your competitors are capturing 92% of all organic leads.</p>

<h3>WNCoders' 360-Degree Search Engine Optimization Strategy:</h3>
<ul>
  <li><strong>Local Qatar Keyword Intelligence:</strong> We uncover high-intent Arabic and English commercial search queries that Qatar decision-makers use daily.</li>
  <li><strong>Technical SEO Perfection:</strong> Resolving indexation bottlenecks, schema markup (LocalBusiness, Organization, Service), speed optimization, and mobile responsiveness.</li>
  <li><strong>Google Business Profile (GBP) Domination:</strong> Local pack ranking so your business appears in the top 3 map results when people search 'near me' in Doha.</li>
  <li><strong>High-Authority Local Backlinks:</strong> Earning mentions and editorial links from reputable Middle Eastern publications and Qatar business directories.</li>
</ul>

<p>Partner with <strong>WNCoders</strong> today and transform your website into an automated lead generation machine in Qatar.</p>
`
  },
  {
    title: "Custom ERP & Software Development in Qatar: Streamline Business Operations in 2026",
    slug: "custom-erp-software-development-qatar",
    excerpt: "Generic software holding your business back? Learn how custom ERP, CRM, and SaaS software built by WNCoders empowers Qatar enterprises to automate workflows and cut operational overhead.",
    category: "Software Development",
    author: "WNCoders Enterprise Division",
    readTime: "9 min read",
    image: "/wncoders-innovative-software-projects.png",
    tags: ["ERP Software Qatar", "Custom Software Development Doha", "CRM Solutions Qatar", "Enterprise Automation Qatar", "WNCoders"],
    faqs: [
      {
        question: "Why choose custom ERP over off-the-shelf software like SAP or Zoho?",
        answer: "Custom ERP built by WNCoders matches your exact Qatar business workflows with zero recurring per-user licensing fees, custom VAT/tax compliance, and seamless integration with your existing legacy tools."
      },
      {
        question: "Can WNCoders integrate custom ERP with Qatar electronic billing and accounting?",
        answer: "Yes, our ERP platforms fully integrate with Qatar tax, WPS salary processing, inventory barcodes, and local financial systems."
      }
    ],
    content: `
<h2>The Challenge with Off-the-Shelf Software in Qatar</h2>
<p>Many growing enterprises in Qatar struggle with rigid legacy software that doesn't adapt to local business regulations, inventory complexities, or multi-currency requirements. Custom enterprise software engineered by WNCoders eliminates workarounds and delivers a tailored system that belongs 100% to your company.</p>

<h3>Custom Solutions Built by WNCoders:</h3>
<ul>
  <li><strong>Enterprise Resource Planning (ERP):</strong> Integrated inventory, procurement, supply chain tracking, and HR management in one unified cloud dashboard.</li>
  <li><strong>Customer Relationship Management (CRM):</strong> Automated lead pipelines, WhatsApp Business API messaging, and deal tracking for sales teams in Doha.</li>
  <li><strong>Warehouse & Fleet Logistics Management:</strong> Barcode scanning, automated dispatching, and live vehicle tracking across Qatar highways.</li>
</ul>

<p>Empower your executive leadership with live business intelligence dashboards. Speak with our software architects at WNCoders today.</p>
`
  },
  {
    title: "E-Commerce Website Development in Qatar: Complete Guide to Selling Online in Doha",
    slug: "ecommerce-website-development-qatar-guide",
    excerpt: "Launch a high-converting eCommerce store in Qatar with seamless QPay, Apple Pay, credit card checkout, and same-day delivery logistics integration with WNCoders.",
    category: "Web Development",
    author: "WNCoders E-Commerce Specialists",
    readTime: "7 min read",
    image: "/WebDevlopmeet.png",
    tags: ["Ecommerce Website Qatar", "Online Store Doha", "Shopify Qatar", "Custom Ecommerce WNCoders", "QPay Payment Gateway"],
    faqs: [
      {
        question: "Which payment gateways are supported for online stores in Qatar?",
        answer: "WNCoders integrates all certified Qatar gateways including QNB Payment Gateway, CBQ, Sadad Qatar, Dibsy, SkipCash, and Apple Pay."
      },
      {
        question: "Can my Qatar eCommerce store handle multi-currency payments in QAR and USD?",
        answer: "Yes, our e-commerce platforms support automatic multi-currency conversion, local VAT calculations, and localized shipping rate APIs."
      }
    ],
    content: `
<h2>The Explosive Growth of Online Retail in Qatar</h2>
<p>Consumers in Qatar have the highest average order value (AOV) in the GCC region. To succeed in this competitive retail market, your eCommerce website must be instant, secure, and optimized for mobile shoppers.</p>

<h3>Features of WNCoders' E-Commerce Platforms:</h3>
<ul>
  <li><strong>One-Click Mobile Checkout:</strong> Integrated with Apple Pay and local Qatar debit/credit cards for maximum conversion rates.</li>
  <li><strong>Inventory Sync Across Physical Stores:</strong> Live stock synchronization between retail stores in Villaggio, Mall of Qatar, and your online shop.</li>
  <li><strong>Localized Delivery Integration:</strong> Automated order dispatch integration with local delivery couriers across Doha, Al Rayyan, and Al Khor.</li>
  <li><strong>Smart Promo Engine:</strong> Coupon codes, bundle discounts, and loyalty reward points for returning Qatar customers.</li>
</ul>

<p>Start selling online with confidence. Let WNCoders engineer your digital storefront.</p>
`
  },
  {
    title: "AI & Machine Learning Solutions in Qatar: Empowering Smart Businesses with WNCoders",
    slug: "ai-solutions-machine-learning-qatar",
    excerpt: "Unlock next-generation business intelligence, predictive analytics, and automated Arabic/English AI customer service agents designed for enterprises in Qatar.",
    category: "Software Development",
    author: "WNCoders AI Research Team",
    readTime: "8 min read",
    image: "/image copy 11.png",
    tags: ["AI Qatar", "Artificial Intelligence Doha", "Machine Learning Qatar", "Chatbot Development Qatar", "WNCoders AI"],
    faqs: [
      {
        question: "How can AI chatbots help my Qatar business?",
        answer: "WNCoders deploys custom LLM-based AI assistants that handle customer inquiries 24/7 in fluent Arabic (Qatari dialect and Modern Standard Arabic) and English, cutting support costs by up to 60%."
      },
      {
        question: "Is AI development secure for proprietary corporate data in Qatar?",
        answer: "Yes, we deploy private, on-premise or sovereign cloud AI models ensuring your corporate data never leaves your secure infrastructure."
      }
    ],
    content: `
<h2>Artificial Intelligence as a Strategic Differentiator in Qatar</h2>
<p>Qatar's National AI Strategy is paving the way for forward-thinking organizations to automate redundant tasks, predict market trends, and deliver hyper-personalized client experiences. WNCoders is at the forefront of AI implementation in Doha.</p>

<h3>Enterprise AI Capabilities at WNCoders:</h3>
<ul>
  <li><strong>Conversational AI & Customer Agents:</strong> Bilingual chatbots trained on your internal documentation, product catalog, and CRM data.</li>
  <li><strong>Predictive Analytics & Forecasting:</strong> Anticipate demand cycles, reduce supply chain bottlenecks, and optimize pricing dynamically.</li>
  <li><strong>Automated Document Processing (OCR):</strong> Instant extraction of data from Qatar IDs, commercial registrations (CR), and supplier invoices.</li>
</ul>
`
  },
  {
    title: "Cost of Mobile App Development in Qatar: A Comprehensive 2026 Budgeting Guide",
    slug: "cost-of-mobile-app-development-in-qatar-2026-guide",
    excerpt: "Planning an app in Qatar? Understand the true cost factors, development stages, backend requirements, and maintenance fees with WNCoders' expert transparency guide.",
    category: "Mobile App Development",
    author: "Vivek Raj",
    readTime: "6 min read",
    image: "/mobile-app-development-services-wncoders.png",
    tags: ["App Development Cost Qatar", "Mobile App Pricing Doha", "Qatar Tech Startup Costs", "WNCoders"],
    faqs: [
      {
        question: "What are the hidden costs of app development in Qatar?",
        answer: "Hidden costs often include Apple Developer Program fees ($99/year), Google Play fees, SMS OTP gateway charges (Ooredoo / Vodafone Qatar), and cloud server hosting. WNCoders provides 100% upfront transparent pricing with zero surprise charges."
      }
    ],
    content: `
<h2>Understanding Mobile App Investment in Qatar</h2>
<p>One of the most frequent questions business owners in Doha ask is: <em>"How much does it cost to build an app in Qatar?"</em> While costs vary based on complexity, having a clear understanding of the investment landscape ensures you budget effectively for high ROI.</p>

<h3>Cost Breakdown by App Type in Doha:</h3>
<table style="width:100%; border-collapse: collapse; margin: 20px 0;">
  <thead>
    <tr style="background: #f1f5f9; text-align: left;">
      <th style="padding: 10px; border: 1px solid #cbd5e1;">App Complexity</th>
      <th style="padding: 10px; border: 1px solid #cbd5e1;">Typical Timeline</th>
      <th style="padding: 10px; border: 1px solid #cbd5e1;">Estimated Cost (QAR)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 10px; border: 1px solid #cbd5e1;">Basic MVP / Catalog App</td>
      <td style="padding: 10px; border: 1px solid #cbd5e1;">3 - 5 Weeks</td>
      <td style="padding: 10px; border: 1px solid #cbd5e1;">QAR 12,000 - 18,000</td>
    </tr>
    <tr>
      <td style="padding: 10px; border: 1px solid #cbd5e1;">E-Commerce / Delivery Marketplace</td>
      <td style="padding: 10px; border: 1px solid #cbd5e1;">6 - 10 Weeks</td>
      <td style="padding: 10px; border: 1px solid #cbd5e1;">QAR 22,000 - 38,000</td>
    </tr>
    <tr>
      <td style="padding: 10px; border: 1px solid #cbd5e1;">Enterprise FinTech / Custom Platform</td>
      <td style="padding: 10px; border: 1px solid #cbd5e1;">10 - 16 Weeks</td>
      <td style="padding: 10px; border: 1px solid #cbd5e1;">QAR 45,000+</td>
    </tr>
  </tbody>
</table>

<p>Get a detailed, customized proposal with exact milestone breakdowns by contacting WNCoders today.</p>
`
  },
  {
    title: "Why Qatar Businesses Need Custom Web Applications Over Templates in 2026",
    slug: "why-qatar-businesses-need-custom-web-applications-2026",
    excerpt: "Why slow WordPress templates and generic site builders fail modern Qatar enterprises. Discover the competitive edge of custom Next.js engineering with WNCoders.",
    category: "Web Development",
    author: "WNCoders Software Division",
    readTime: "7 min read",
    image: "/WebDevlopmeet.png",
    tags: ["Custom Web Apps Qatar", "Nextjs Developers Qatar", "React Agency Doha", "WNCoders Engineering"],
    faqs: [
      {
        question: "Can an existing WordPress site in Qatar be migrated to Next.js by WNCoders?",
        answer: "Yes, we specialize in modern headless migrations, preserving all your existing SEO URLs while boosting speed by over 300%."
      }
    ],
    content: `
<h2>The Hidden Liabilities of Generic Website Templates</h2>
<p>In Qatar's competitive marketplace, first impressions matter tremendously. When high-net-worth clients visit a website that loads slowly, shows broken layouts on mobile, or looks like a recycled template, brand trust immediately erodes.</p>

<h3>The Custom Engineering Advantage with WNCoders:</h3>
<ul>
  <li><strong>Zero Bloat:</strong> Custom React and Next.js applications only load the exact code your users need, resulting in instant page transitions.</li>
  <li><strong>Unmatched Cybersecurity:</strong> Headless and serverless architectures prevent database injection and common WordPress plugin vulnerabilities.</li>
  <li><strong>Unlimited Integration Capabilities:</strong> Connect directly to internal CRMs, WhatsApp notification APIs, and local Qatar payment systems without third-party plugin limitations.</li>
</ul>
`
  },
  {
    title: "Cloud Infrastructure & DevOps in Qatar: Ensuring 99.99% Uptime for Mission-Critical Systems",
    slug: "cloud-infrastructure-devops-services-qatar",
    excerpt: "Learn how WNCoders designs fault-tolerant cloud architectures on AWS, Azure, and Google Cloud with automated CI/CD pipelines for Qatar enterprises.",
    category: "Software Development",
    author: "WNCoders Cloud Architects",
    readTime: "8 min read",
    image: "/cloud-devops-services-wncoders.png",
    tags: ["DevOps Qatar", "Cloud Hosting Doha", "AWS Qatar", "Azure Cloud Doha", "WNCoders DevOps"],
    faqs: [
      {
        question: "Does WNCoders support local Qatar cloud data residency?",
        answer: "Yes, we deploy architectures utilizing Google Cloud Platform (GCP) Doha region and Microsoft Azure Qatar regions, complying strictly with Qatar data residency requirements."
      }
    ],
    content: `
<h2>The Value of Robust Cloud Architecture in Doha</h2>
<p>Modern businesses cannot afford downtime. A single hour of system failure during peak business hours in Qatar can cause catastrophic revenue and reputational loss. WNCoders designs self-healing cloud infrastructure that scales automatically under heavy traffic spikes.</p>

<h3>WNCoders DevOps & Cloud Services:</h3>
<ul>
  <li><strong>Automated CI/CD Deployment:</strong> Push bug fixes and new features with zero downtime through automated test pipelines.</li>
  <li><strong>Containerization with Docker & Kubernetes:</strong> Modular microservices that scale individual system components on demand.</li>
  <li><strong>Proactive 24/7 Monitoring:</strong> Live alerts for CPU spikes, database queries, and security intrusions before they impact end users.</li>
</ul>
`
  },
  {
    title: "Digital Transformation in Doha: Strategic Roadmap for Qatar SMEs and Corporations",
    slug: "digital-transformation-in-doha-qatar-roadmap",
    excerpt: "Navigate Qatar's Vision 2030 digital evolution. A step-by-step roadmap by WNCoders for modernizing legacy workflows, adopting cloud solutions, and automating sales.",
    category: "Software Development",
    author: "WNCoders Strategy Advisory",
    readTime: "9 min read",
    image: "/wncoders-innovative-software-projects.png",
    tags: ["Digital Transformation Qatar", "Qatar Vision 2030 Tech", "IT Consulting Doha", "WNCoders Advisory"],
    faqs: [
      {
        question: "How can my company get started with a digital audit in Qatar?",
        answer: "Reach out to WNCoders for a comprehensive, zero-obligation digital assessment where we review your website speed, software bottlenecks, and SEO ranking opportunities."
      }
    ],
    content: `
<h2>Qatar's Vision 2030: A Catalyst for Business Modernization</h2>
<p>The state of Qatar is transforming into an advanced knowledge-based economy. For local companies, digital transformation is no longer optional—it is a fundamental requirement for survival and market dominance.</p>

<h3>Key Pillars of Digital Transformation by WNCoders:</h3>
<ol>
  <li><strong>Customer-Centric Omnichannel Experience:</strong> Harmonizing web, mobile app, and WhatsApp customer touchpoints into a unified CRM.</li>
  <li><strong>Cloud-Native Infrastructure:</strong> Migrating on-premise hardware to secure, scalable cloud servers in Doha.</li>
  <li><strong>Data-Driven Decision Making:</strong> Real-time executive dashboards aggregating sales, customer churn, and inventory metrics.</li>
  <li><strong>Automated Business Operations:</strong> Replacing manual spreadsheets and paper invoices with custom enterprise web applications.</li>
</ol>

<h3>Partner with Qatar's Leading Software Partner</h3>
<p>At <strong>WNCoders</strong>, we don't just write code—we build digital assets that fuel long-term commercial growth in Qatar. Contact our leadership team today at <strong>+974 31175515</strong> or email <strong>info@worknestconnect.com</strong>.</p>
`
  }
];

async function seed() {
  try {
    console.log("Connecting to MongoDB...");
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to: ${conn.connection.host}`);

    // Seed Categories
    const categoriesToEnsure = [
      { name: "Web Development", slug: "web-development", description: "Modern website development and full stack web solutions in Qatar" },
      { name: "Mobile App Development", slug: "mobile-app-development", description: "iOS and Android mobile application development in Doha" },
      { name: "Software Development", slug: "software-development", description: "Custom ERP, CRM, and cloud software engineering in Qatar" },
      { name: "SEO & Digital Marketing", slug: "seo-digital-marketing", description: "Google ranking and search engine optimization services in Doha" }
    ];

    for (const cat of categoriesToEnsure) {
      await Category.findOneAndUpdate(
        { slug: cat.slug },
        cat,
        { upsert: true, new: true }
      );
    }
    console.log("Categories ensured.");

    let insertedCount = 0;
    for (const blog of blogs) {
      const result = await Blog.findOneAndUpdate(
        { slug: blog.slug },
        blog,
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      console.log(`[+] Upserted blog: ${result.title}`);
      insertedCount++;
    }

    console.log(`\nSuccessfully created/updated ${insertedCount} SEO-optimized blogs for Qatar!`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding blogs:", error);
    process.exit(1);
  }
}

seed();
