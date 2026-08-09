// lib/data.ts

export const siteConfig = {
  name: "BrightSmile Dental",
  tagline: "Where Every Smile Tells a Story",
  address: "42 Medico Tower, Road 7, Sector 10, Uttara, Dhaka-1230, Bangladesh",
  phone: "+880 1711-234567",
  email: "care@brightsmile.com.bd",
  hours: {
    weekdays: "Sunday – Thursday: 9:00 AM – 8:00 PM",
    friday: "Friday: 3:00 PM – 8:00 PM",
    saturday: "Saturday: 9:00 AM – 6:00 PM",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1574.8006383835302!2d90.4148693181744!3d24.000933475690523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755db00181bd1af%3A0x73ae21233c705abf!2sFlora%20Advance%20Dental!5e0!3m2!1sen!2sbd!4v1786316097826!5m2!1sen!2sbd",
};

// ─── Doctor Data ─────────────────────────────────────────────
export const doctor = {
  name: "Dr. Nadia Rahman",
  title: "BDS, FCPS (Oral & Maxillofacial Surgery)",
  role: "Lead Consultant & Founder",
  bio: [
    "Dr. Nadia Rahman is a distinguished dental surgeon with over 15 years of experience transforming smiles across Bangladesh. A gold medalist from Dhaka Dental College, she completed her FCPS specialization with distinction and pursued advanced training in implantology and cosmetic dentistry at King's College London.",
    "Passionate about pain-free dentistry and patient comfort, Dr. Rahman founded BrightSmile Dental in 2010 with a single mission: to bring world-class oral care to Dhaka. She is a fellow of the Bangladesh Dental Society and a visiting lecturer at Dhaka Dental College.",
  ],
  qualifications: [
    "BDS — Dhaka Dental College (Gold Medalist)",
    "FCPS — Oral & Maxillofacial Surgery",
    "Advanced Implantology — King's College London",
    "Cosmetic Dentistry Certificate — NYU Dental",
    "Fellow, Bangladesh Dental Society",
  ],
  imageUrl:
    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80",
  experience: "15+ Years",
  patients: "10,000+",
  awards: "8 Awards",
};

// ─── Services Data ────────────────────────────────────────────
export const services = [
  {
    id: 1,
    icon: "Smile",
    title: "General Dentistry",
    description:
      "Comprehensive oral exams, digital X-rays, fillings, and preventive care tailored to keep your smile healthy for a lifetime.",
    color: "teal",
  },
  {
    id: 2,
    icon: "Sparkles",
    title: "Cosmetic Dentistry",
    description:
      "Teeth whitening, porcelain veneers, smile makeovers, and bonding to craft the radiant smile you deserve.",
    color: "blue",
  },
  {
    id: 3,
    icon: "Activity",
    title: "Orthodontics",
    description:
      "Traditional braces and Invisalign clear aligners for children, teens, and adults seeking straighter smiles.",
    color: "indigo",
  },
  {
    id: 4,
    icon: "Shield",
    title: "Oral Surgery",
    description:
      "Expert wisdom tooth extraction, implant placement, and other surgical procedures with gentle precision.",
    color: "cyan",
  },
  {
    id: 5,
    icon: "Heart",
    title: "Pediatric Dentistry",
    description:
      "Kid-friendly, fear-free dental visits designed to build positive oral health habits from the very first tooth.",
    color: "rose",
  },
  {
    id: 6,
    icon: "Zap",
    title: "Emergency Care",
    description:
      "Same-day appointments for dental emergencies — toothaches, broken teeth, and trauma treated with urgency.",
    color: "amber",
  },
];

// ─── Technology & Instruments ─────────────────────────────────
export const technologies = [
  {
    id: 1,
    icon: "ScanLine",
    title: "Digital X-Rays",
    description:
      "90% less radiation than traditional film. Instant, high-definition imaging for precise diagnosis.",
  },
  {
    id: 2,
    icon: "Zap",
    title: "Laser Dentistry",
    description:
      "Minimally invasive soft-tissue procedures with faster healing, less pain, and no sutures.",
  },
  {
    id: 3,
    icon: "Camera",
    title: "Intraoral Cameras",
    description:
      "Tiny HD cameras let you see exactly what your dentist sees — transparency in every diagnosis.",
  },
  {
    id: 4,
    icon: "Cpu",
    title: "CAD/CAM Crowns",
    description:
      "Same-day ceramic crowns designed, milled, and placed in a single visit using 3D technology.",
  },
  {
    id: 5,
    icon: "Wind",
    title: "Air Abrasion",
    description:
      "Drill-free micro-decay removal using a stream of alumina particles — no needle, no noise.",
  },
  {
    id: 6,
    icon: "Shield",
    title: "Sterilization Suite",
    description:
      "Hospital-grade autoclave sterilization and disposable barriers for your absolute safety.",
  },
];

// ─── Pricing Data ─────────────────────────────────────────────
export const pricingCategories = [
  {
    category: "Consultation & Examination",
    items: [
      {
        service: "Initial Consultation & Oral Exam",
        price: 500,
        note: "Includes basic X-ray",
      },
      { service: "Follow-up Consultation", price: 300, note: "" },
      { service: "Full Mouth Digital X-Ray (OPG)", price: 1200, note: "" },
      { service: "Intraoral X-Ray (Per Film)", price: 200, note: "" },
    ],
  },
  {
    category: "Preventive Care & Cleaning",
    items: [
      {
        service: "Professional Teeth Cleaning (Scaling)",
        price: 1500,
        note: "Ultrasonic + hand scaling",
      },
      { service: "Polishing & Stain Removal", price: 800, note: "" },
      { service: "Fluoride Treatment", price: 600, note: "Per arch" },
      { service: "Pit & Fissure Sealants", price: 700, note: "Per tooth" },
    ],
  },
  {
    category: "Restorative Dentistry",
    items: [
      {
        service: "Composite (Tooth-Coloured) Filling",
        price: 2000,
        note: "Per tooth, any surface",
      },
      { service: "GIC Filling", price: 1200, note: "Per tooth" },
      {
        service: "Root Canal Treatment (Anterior)",
        price: 6000,
        note: "Per tooth",
      },
      {
        service: "Root Canal Treatment (Posterior)",
        price: 9000,
        note: "Per tooth",
      },
      {
        service: "Porcelain-Fused-to-Metal Crown",
        price: 8000,
        note: "Per unit",
      },
      {
        service: "Full Ceramic (Zirconia) Crown",
        price: 14000,
        note: "Per unit",
      },
    ],
  },
  {
    category: "Cosmetic Dentistry",
    items: [
      {
        service: "In-Office Teeth Whitening",
        price: 8000,
        note: "Both arches",
      },
      {
        service: "Take-Home Whitening Kit",
        price: 4500,
        note: "Includes custom trays",
      },
      { service: "Porcelain Veneer", price: 15000, note: "Per tooth" },
      { service: "Composite Bonding / Veneer", price: 5000, note: "Per tooth" },
      {
        service: "Smile Makeover Consultation",
        price: 1000,
        note: "Applied to treatment",
      },
    ],
  },
  {
    category: "Orthodontics",
    items: [
      {
        service: "Traditional Metal Braces",
        price: 45000,
        note: "Full treatment",
      },
      {
        service: "Ceramic (Clear) Braces",
        price: 60000,
        note: "Full treatment",
      },
      {
        service: "Invisalign Clear Aligners",
        price: 95000,
        note: "Starts from",
      },
      { service: "Retainer (Single Arch)", price: 3500, note: "" },
    ],
  },
  {
    category: "Oral Surgery & Implants",
    items: [
      { service: "Simple Tooth Extraction", price: 1500, note: "" },
      {
        service: "Surgical / Wisdom Tooth Extraction",
        price: 5000,
        note: "Per tooth",
      },
      {
        service: "Dental Implant (Titanium Post)",
        price: 35000,
        note: "Excludes crown",
      },
      { service: "Implant Crown (Zirconia)", price: 18000, note: "Per unit" },
    ],
  },
];

// ─── Reviews / Testimonials ───────────────────────────────────
export const reviews = [
  {
    id: 1,
    name: "Fatema Begum",
    role: "Teacher, Mirpur",
    rating: 5,
    text: "Dr. Nadia is nothing short of a miracle worker. I had severe dental anxiety for years and avoided the dentist entirely. From the first consultation, her team made me feel so at ease. My root canal was genuinely painless. BrightSmile has changed my life.",
    avatar: "FB",
    date: "March 2024",
  },
  {
    id: 2,
    name: "Rafiqul Islam",
    role: "Software Engineer, Uttara",
    rating: 5,
    text: "Got Invisalign done here and the results are phenomenal. The whole process took 14 months and the team's communication was stellar throughout. My smile looks incredible and I couldn't be happier with the investment.",
    avatar: "RI",
    date: "February 2024",
  },
  {
    id: 3,
    name: "Sabrina Chowdhury",
    role: "Homemaker, Gulshan",
    rating: 5,
    text: "Brought my 7-year-old here who was terrified of dentists. The staff was so patient and playful with him — by the end he was laughing. The clinic is spotlessly clean and modern. Highly recommend the pediatric services!",
    avatar: "SC",
    date: "January 2024",
  },
  {
    id: 4,
    name: "Tariq Hossain",
    role: "Businessman, Dhanmondi",
    rating: 5,
    text: "Had 6 zirconia crowns done as part of a full smile makeover. Absolutely professional service, incredibly natural-looking results. Dr. Rahman pays attention to the finest details. Worth every taka — I smile with total confidence now.",
    avatar: "TH",
    date: "December 2023",
  },
  {
    id: 5,
    name: "Nusrat Jahan",
    role: "Doctor, Banani",
    rating: 5,
    text: "As a medical professional myself, I evaluate clinics critically. BrightSmile meets and exceeds international sterilization standards. The digital X-ray equipment is state-of-the-art and the team's clinical knowledge is impressive.",
    avatar: "NJ",
    date: "November 2023",
  },
  {
    id: 6,
    name: "Karim Uddin",
    role: "University Student, Gazipur",
    rating: 4,
    text: "Got teeth whitening done before my graduation. The results were amazing — multiple shades whiter in just one session. Very affordable compared to other clinics in Dhaka. Will definitely be coming back for regular cleanings.",
    avatar: "KU",
    date: "October 2023",
  },
];
