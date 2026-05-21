/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Category, Doctor, FAQ, Review, GalleryImage, BeforeAfterPair } from './types';

export const CLINIC_INFO = {
  name: "Auroma Dental Clinic & Oral Cancer Detection Centre",
  tagline: "Advanced Dental Care & Oral Cancer Screening Centre",
  location: "First Floor, Signature Complex, Opposite L&T circle, Karelibaug, Vadodara, Gujarat - 390018",
  landmark: "Opposite L&T Circle, Karelibaug",
  city: "Vadodara, India",
  phone: "+91 98250 88201",
  whatsapp: "919825088201",
  email: "connect@auromadental.com",
  timings: [
    { day: "Monday - Saturday (Morning)", time: "10:00 AM - 01:30 PM" },
    { day: "Monday - Saturday (Evening)", time: "05:00 PM - 08:30 PM" },
    { day: "Sunday", time: "Strictly by Appointment" }
  ],
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.0123565611116!2d73.20141235678121!3d22.31534431238914!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc884fa6e297f%3A0xc6cb1c738ae9bd20!2sKarelibaug%2C%20Vadodara%2C%20Gujarat%20390018!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
};

export const CLINIC_OVERVIEW = {
  title: "A Beacon of Safe, Calming, and Advanced Practice",
  subtitle: "First Floor, Signature Complex, Karelibaug",
  paragraphs: [
    "Auroma Dental Clinic & Oral Cancer Detection Centre has established itself as one of the most trusted names for modern, hygienic, and precise dental practice in Vadodara. Strategically situated at Karelibaug, our facility operates with uncompromising international standards of sanitization, advanced digital diagnostics, and compassionate clinical care.",
    "Founded by a clinical visionary specializing in preventative oral medicine and advanced therapeutics, our clinic has earned a stellar reputation for dual excellence: executing complex restorative dental procedures and leading preventative oral cancer screening protocols in Gujarat.",
    "Whether you are seeking custom smile designing, painless micro-root canals, high-stability dental implants, or a screening for mucosal lesions, we look forward to greeting you within a calming sanctuary built to dissolve all medical anxieties."
  ],
  stats: [
    { label: "Successful Treatments", value: "8,500+" },
    { label: "Oral Screenings Completed", value: "3,200+" },
    { label: "Years Combined Experience", value: "15+" },
    { label: "Sterilization Protocols", value: "Class-B" }
  ]
};

export const SPECIALTIES: Category[] = [
  {
    id: "oral-cancer-screening",
    name: "Oral Cancer Screening",
    description: "State-of-the-art diagnostic screening for early mucosal changes, oral submucous fibrosis (OSMF), leukoplakia, and pre-cancerous lesions.",
    icon: "ShieldAlert",
    treatmentCount: 2
  },
  {
    id: "dental-implants",
    name: "Dental Implants",
    description: "Highly stable, bio-compatible titanium and ceramic implants designed to mimic natural root systems and restore permanent structural support.",
    icon: "Layers",
    treatmentCount: 3
  },
  {
    id: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    description: "Transformative smile makeovers, ceramic veneers, laminates, and teeth whitening procedures tailored to establish perfect aesthetic facial harmony.",
    icon: "Sparkles",
    treatmentCount: 3
  },
  {
    id: "restorative-dentistry",
    name: "Restorative Dentistry",
    description: "Complete reconstructions utilizing micro-precision dental crowns, fixed bridges, painless root canals, and metal-free aesthetic fillings.",
    icon: "Sparkles",
    treatmentCount: 4
  },
  {
    id: "preventive-dentistry",
    name: "Preventive Dentistry",
    description: "Thorough plaque scaling, deep clinical polishing, pediatric topical fluoride coatings, and early cavity sealing to safeguard lifetime oral health.",
    icon: "Activity",
    treatmentCount: 4
  },
  {
    id: "family-dental-care",
    name: "Family Dental Care",
    description: "Gentle dental consultations and treatment sequences suitable for all generations, ranging from infant oral hygiene up to complete dentures for seniors.",
    icon: "Users",
    treatmentCount: 3
  }
];

export const SERVICES: Service[] = [
  {
    id: "oral-cancer-detection",
    title: "Oral Cancer Detection & Screening",
    description: "Clinical examination utilizing advanced visual tools, palpation, and biopsy protocols for early detection of pre-cancerous changes.",
    longDescription: "Our specialized Oral Cancer Screening is our hallmark community defense. Using non-invasive clinical visualization methods and advanced screening aids, we inspect the entire oral cavity (buccal mucosa, lateral tongue borders, and floor of the mouth) to spot micro-lesions, submucous fibrosis (OSMF), and erythroplakias long before they transition into malignant stages. Early detection increases recovery success rate to more than 90%.",
    icon: "ShieldCheck",
    category: "oral-cancer-screening",
    isSpecialized: true,
    highlights: ["Detailed examination of risk habits", "Inspection of hard-to-see areas", "Precise cytological punch biopsies if indicated", "Complete early diagnosis report within standard windows"],
    duration: "20 Minutes"
  },
  {
    id: "dental-implants-service",
    title: "Dental Implants",
    description: "Permanent replacement of missing teeth with bio-compatible titanium posts topped with customized ceramic crowns.",
    longDescription: "Auroma's Dental Implants provide an exceptional anchor for restoring single, multiple, or a complete arch of missing teeth. We employ ultra-premium osteo-integrated titanium fixtures that fuse into the bone structure, avoiding the need to shave down neighboring teeth. It behaves, feels, is brushed, and functions exactly like a natural tooth.",
    icon: "Dribbble", // placeholder/visual
    category: "dental-implants",
    highlights: ["Surgical-grade sterile environment", "Flapless computer-guided micro-drilling", "Minimal post-operative load and rapid healing", "Lifetime warrantied implant components available"],
    duration: "45-60 Minutes"
  },
  {
    id: "root-canal-treatment",
    title: "Root Canal Treatment (RCT)",
    description: "Painless single-sitting rotary root canal therapy to save damaged, decaying, or highly painful teeth.",
    longDescription: "We specialize in modern, painless Endodontic therapy (Root Canal Treatment) utilizing state-of-the-art apex locators and computerized rotary systems. This advanced process removes infected pulp tissue inside the root canal with dramatic precision, completely curing deep-seated toothaches while preserving your original crown structure.",
    icon: "Heart",
    category: "restorative-dentistry",
    highlights: ["Single-sitting option for acute cases", "Computerized apex locators minimize radiation", "Painless anesthesia delivery system", "Hygienic 3D hermetic sealing of canals"],
    duration: "30-45 Minutes"
  },
  {
    id: "smile-designing",
    title: "Smile Designing & Veneers",
    description: "Bespoke aesthetic dental designs using ultra-thin porcelain veneers, laminates, and composite bonding.",
    longDescription: "Our Smile Designing service is a blend of facial geometry, tooth contour charting, and cosmetic arts. Using customized mock-ups, we design porcelain veneers and premium E-Max laminates to fix color imbalances, spacing alignments, chips, or short crowns, granting you a confident, radiant smile that complements your natural features.",
    icon: "Sparkles",
    category: "cosmetic-dentistry",
    isSpecialized: true,
    highlights: ["Digital Smile Design (DSD) conceptualization", "Minimal tooth reduction veneer preparation", "High-translucency lifelike E-Max ceramics", "Perfect shade match in light-controlled setups"],
    duration: "2 Sessions"
  },
  {
    id: "ceramic-crowns-bridges",
    title: "Ceramic Crowns & Bridges",
    description: "High-integrity, metal-free zirconium crowns and multi-unit bridges to restore damaged dental regions.",
    longDescription: "We craft dental crowns and structural fixed bridges using 100% metal-free, high-strength Zirconia and CAD-CAM milled ceramics. Designed to bear extreme biting forces, these premium crowns offer perfect marginal adaptation, zero graying borders at the gumline, and a brilliant aesthetic finish.",
    icon: "Award",
    category: "restorative-dentistry",
    highlights: ["Digitally scanned oral impressions (No messy materials)", "5-year to lifetime backup replacement guarantees", "High fracture resistance suited for molars", "Bio-compatible and non-reactive with periodontal tissues"],
    duration: "2 Sessions"
  },
  {
    id: "laser-dentistry",
    title: "Laser Dentistry",
    description: "Minimally invasive, suture-free soft tissue laser treatments for gum reshaping and rapid ulcer healing.",
    longDescription: "Laser dentistry brings unprecedented relief to soft-tissue treatments. We employ diode surgical dental lasers for pocket disinfection, rapid aphthous ulcer healing, painless frenectomy, and clinical depigmentation of dark gums (gum bleaching). Laser intervention ensures almost zero bleeding and eliminates the need for suture lines.",
    icon: "Sun",
    category: "preventive-dentistry",
    isSpecialized: true,
    highlights: ["Fast depigmentation within 40 minutes", "Bloodless and stitch-free soft tissue reshaping", "Instant diagnostic relief for painful oral ulcers", "High sanitizing action kills localized bacterial colonies"],
    duration: "15-30 Minutes"
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    description: "Clinical-intensity light-activated teeth whitening to safely lift years of stains and discolorations.",
    longDescription: "Get a smile multiple shades brighter in a single session inside our comfortable clinical suite. Using premium whitening gels activated by a specialized dental cool-light source, we break down persistent deeper stains caused by coffee, tea, turmeric, smoking, or aging without dehydrating or sensitizing your protective enamel layer.",
    icon: "Sparkles",
    category: "cosmetic-dentistry",
    highlights: ["Up to 8 shades lighter in 45 minutes", "Custom gum barriers prevent chemical irritation", "Formulated with desensitizers for zero pain", "Includes home maintenance toolkit"],
    duration: "45 Minutes"
  },
  {
    id: "dental-consultation",
    title: "Comprehensive Assessment",
    description: "Thorough digital intra-oral scanning, diagnostic digital X-rays, and customized treatment blueprinting.",
    longDescription: "A proper treatment begins with a precise diagnosis. Our standard comprehensive consultation includes intraoral camera visualization, micro-exposure digital dental radiograms, habit evaluations, cancer screening palpations, and a fully personalized digital plan matching your biological goals and budget.",
    icon: "FileText",
    category: "preventive-dentistry",
    highlights: ["Digital intra-oral camera video overview", "Low-radiation digital radiovisiography (RVG)", "Step-by-step graphical treatment explanations", "Printed care planning with exact estimates"],
    duration: "20-30 Minutes"
  },
  {
    id: "tooth-extraction",
    title: "Tooth Extraction & Minor Surgery",
    description: "Gentle atraumatic tooth extraction and surgical wisdom tooth impactions using clinical microsurgical instruments.",
    longDescription: "At Auroma, pulling a tooth is treated with extreme clinical gentleness. We execute socket-preservation techniques using specialized micro-elevators to protect the surrounding bone. For impacted wisdom teeth, we employ microscopic drilling structures to safely extract roots near mandibular nerves.",
    icon: "Scissors",
    category: "family-dental-care",
    highlights: ["Atraumatic elevation protects surrounding bone structure", "Platelet-Rich Fibrin (PRF) placement for rapid socket closure", "Detailed post-extraction medication regime", "Minimal post-surgical bruising or swelling"],
    duration: "30-45 Minutes"
  },
  {
    id: "dentures-service",
    title: "Custom Modern Dentures",
    description: "Flexible, high-stability partial or complete dentures designed to restore natural speech and mastication.",
    longDescription: "For our senior patients, we design highly anatomical dentures using modern flexible materials such as BPS and Valplast. These lightweight partial and complete dentures fit securely against the palatal tissues without irritating, sliding, or causing awkward clicks, restoring full eating freedom and structured jaw health.",
    icon: "Compass",
    category: "family-dental-care",
    highlights: ["Impact-resistant BPS dental materials", "Highly customizable tooth setups to mimic native bite", "Flexible metal-free clasp systems for partials", "Denture stabilization via implant screws available (All-on-4)"],
    duration: "3-4 Sessions"
  }
];

export const CANCER_DETECTION_FACTS = {
  title: "Specialized Oral Cancer Screening: Early Action Saves Lives",
  narrative: "Oral squamous cell carcinoma is highly prevalent in Vadodara and the wider Gujarat region due to widespread exposure to betel nut chewing (gutka), mawa, tobacco, and modern triggers. However, when spotted early, oral cancer has an exceptional recovery prognosis.",
  keyPoints: [
    {
      title: "Silent Stages",
      description: "Early-stage cancer or dysplasia is almost always completely painless. It looks like a simple red, white, or mixed patch on the cheeks or tongue, easily missed during routine self-assessments."
    },
    {
      title: "Who Needs Screening?",
      description: "Any individual with habits like tobacco, gutka, supari, smoking, or experiencing sharp tooth scraping, or suffering from ulcers that have not fully healed within 14 days."
    },
    {
      title: "The OSMF Sentinel",
      description: "Oral Submucous Fibrosis (OSMF) is characterized by reduced mouth opening, stiff gums, and high burning sensation to hot food. Early intervention halts further fibrotic deterioration."
    },
    {
      title: "Professional Screening Advantage",
      description: "We use clinical magnification, visual tissue fluorescence, and detailed manual head/neck palpation to identify suspicious lesions before they are evident to the naked eye."
    }
  ],
  warningSigns: [
    { text: "A persistent white patch (Leukoplakia) or red patch (Erythroplakia) in the mouth.", icon: "AlertTriangle" },
    { text: "A sore tissue or ulcer that fails to heal within two consecutive weeks.", icon: "AlertOctagon" },
    { text: "Gradual stiffness in jaw movement, difficulty chewing, or decreased mouth opening.", icon: "Activity" },
    { text: "A localized swelling, hard lump, or numbness in any area of the mouth or neck.", icon: "Users" }
  ],
  statsBox: [
    { pct: "90%", text: "Relative survival rate when oral cancer is detected and treated in Stage I." },
    { pct: "15 min", text: "Time for a comprehensive, non-invasive screening at our Karelibaug clinic." },
    { pct: "Zero", text: "Pain. The screening combines thorough sterile optical evaluation and digital diagnostic palpation." }
  ]
};

export const DOCTORS: Doctor[] = [
  {
    name: "Dr. Arpan Shah",
    role: "Founder & Chief Dental Surgeon",
    degrees: ["B.D.S.", "M.D.S. (Oral Medicine, Diagnostics, and Maxillofacial Pathology)"],
    specialty: "Aesthetic Dentistry, Oral Implantology & Specialist in Oral Cancer Pre-screenings",
    experience: "12+ Years Clinical Excellence",
    bio: [
      "Dr. Arpan Shah is a distinguished Oral Health Specialist in Vadodara, renowned for his rare academic background in Oral Diagnostics and Maxillofacial Pathology. He specializes in spotting complex mucosal disorders, OSMF, pre-malignant lesions, and directing advanced restorative dental systems.",
      "Having completed his post-graduation from one of Gujarat's premier medical institutes, he dedicated years to formulating non-invasive diagnostics protocols. Beyond clinical work, Dr. Shah is a frequent key speaker on oral health care and early tobacco-cessation programs as part of cancer prevention drives."
    ],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
    registrations: ["Gujarat State Dental Council Council Reg No: G-14285", "Indian Association of Oral & Maxillofacial Pathologists"],
    achievements: [
      "Recipient of Outstanding Health Care Provider Award in South Gujarat",
      "Pioneered school educational programs for early cancer habits identification",
      "Certified Digital Smile Design Specialist"
    ]
  },
  {
    name: "Dr. Priya Shah",
    role: "Senior Consultant Dentist",
    degrees: ["B.D.S.", "M.D.S. (Periodontology & Oral Implantologist)"],
    specialty: "Advanced Implant Procedures, Gum Rejuvenation, Laser Gums Therapy",
    experience: "10+ Years Dedicated Experience",
    bio: [
      "Dr. Priya Shah is an expert in surgical dentistry and periodontal restoration. Her gentle patient interaction paired with precise micro-surgical skills makes her highly sought-after. She focuses on saving compromised teeth through advanced clinical bone grafting and soft tissue laser therapies.",
      "She has trained internationally on immediate-loading implants, allowing patients with significant bone atrophy to receive secure permanent teeth setups in an incredibly brief period."
    ],
    image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=600",
    registrations: ["Gujarat State Dental Council Council Reg No: G-15102", "Indian Society of Periodontology"],
    achievements: [
      "Fellow of International Congress of Oral Implantologists (ICOI)",
      "Published research author in peer-reviewed National Dental Journals",
      "Specially trained in Minimally Invasive Diode Laser Procedures"
    ]
  }
];

export const GALLERY_ITEMS: GalleryImage[] = [
  {
    id: "gal1",
    title: "Auroma Clinic Entrance & Sterile Reception Lounge",
    category: "reception",
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal2",
    title: "State-of-the-art Ergo-Dental Operatory Suite",
    category: "interior",
    url: "https://images.unsplash.com/photo-1513828742140-ccaa2adaf212?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal3",
    title: "Digital Radiovisiography (RVG) & Computerized Apex Locators",
    category: "equipment",
    url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal4",
    title: "Patient Comfort Setup with Relaxing Ambient Music and Ergonomic Seating",
    category: "patient",
    url: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal5",
    title: "Autoclave Class-B Triple-Vacuum Sterilization System",
    category: "equipment",
    url: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal6",
    title: "Consultation Chambers for Confidential Diagnosis & Case Discussions",
    category: "interior",
    url: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800"
  }
];

export const BEFORE_AFTER_GALLERY: BeforeAfterPair[] = [
  {
    id: "ba1",
    title: "Complete Esthetic Veneers Replacement",
    description: "Correction of severe enamel staining, anterior micro-fractures, and crowding with six E-Max Porcelain veneers.",
    beforeUrl: "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=400", // detailed dental examination view
    afterUrl: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=400", // beautiful perfect white smile
    treatmentName: "Smile Designing"
  },
  {
    id: "ba2",
    title: "Fixed Zirconia Restoration",
    description: "Reconstruction of missing pre-molar teeth using a customized CAD-CAM Zirconia multiunit bridge.",
    beforeUrl: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=400", // pre-op dental diagnostic checking
    afterUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400", // confident patient smile with healthy restored teeth
    treatmentName: "Ceramic Crowns & Bridges"
  }
];

export const TESTIMONIALS: Review[] = [
  {
    id: "rev1",
    author: "Shalesh Patel",
    role: "Local Guide · Karelibaug Resident",
    rating: 5,
    date: "1 month ago (Google Review)",
    text: "I was extremely concerned about a white patch on my inner cheek that hadn't healed for ages. Visited Dr. Arpan Shah based on local recommendations, and he is a total expert! He carried out a non-invasive screening, explained everything with great pathology charts, and put my worries at ease. His diagnostic skill is simply superb. The space is cleaner than any boutique hotel!",
    avatarColor: "bg-blue-600",
    verified: true
  },
  {
    id: "rev2",
    author: "Meera Trivedi",
    role: "Verified Patient · Vadodara",
    rating: 5,
    date: "2 weeks ago (Google Review)",
    text: "Dr. Priya Shah converted my massive fear of root canals into a totally comfortable, painless experience! She did the entire root canal in a single sitting using rotary machines. I sat back and listened to calming music while getting treated. Zero pain even after the anesthesia wore off! Truly professional and state-of-the-art dental care in Vadodara.",
    avatarColor: "bg-teal-600",
    verified: true
  },
  {
    id: "rev3",
    author: "Anand Chaturvedi",
    role: "Corporate Executive",
    rating: 5,
    date: "3 months ago",
    text: "The absolute best clinic for dental implants in Alkapuri / Karelibaug side. Dr. Priya Shah is incredibly trained; she explained the bone fusion process digitally beforehand. The hygiene protocol is top class—you witness class-B autoclave pouches opened right in front of you. Truly premium treatment and the results look exceptionally natural.",
    avatarColor: "bg-[#854d0e]",
    verified: true
  },
  {
    id: "rev4",
    author: "Roshni Solanki",
    role: "Educator",
    rating: 5,
    date: "15 days ago",
    text: "Took my elderly father to Auroma for new complete dentures and habit-related OSMF consultation. The patience with which the doctors handled him was heartwarming. They kept my father feeling valued, did a complete oral screening, and delivered beautiful light BPS dentures. Highly recommend Dr. Arpan Shah and his dedicated team!",
    avatarColor: "bg-emerald-700",
    verified: true
  }
];

export const FAQS: FAQ[] = [
  {
    question: "Does the Oral Cancer Screening involve pain or blood?",
    category: "Screening",
    answer: "Absolutely not! Our primary Oral Cancer screening is completely painless, comfortable, and non-invasive. It is completed in about 15 minutes and consists of physical visualization under microscopic light, thorough manual head/neck palpation to detect enlarged lymph nodes/swelling, and tissue imaging if needed. A physical biopsy is only proposed if an active leukoplakia or ulcer appears highly suspicious."
  },
  {
    question: "Is root canal treatment (RCT) really painless at Auroma?",
    category: "Treatments",
    answer: "Yes, entirely. We use computerized rotary endodontics and high-performance tranquil anesthetics that completely numb the tooth structure. Most of our clients report that their root canal feels no different than getting a minor tooth filling."
  },
  {
    question: "How long do Dental Implants last, and what is the process?",
    category: "Treatments",
    answer: "When placed correctly, dental implants can last a lifetime! Placement involves a minor, sterile, drill-guided clinical procedure under local anesthesia to secure the titanium anchor post. After 3 months of osseointegration (fusing perfectly with the jawbone), a customized, metal-free ceramic crown is secured permanently. We only use certified international implant brands with verifiable QR warranties."
  },
  {
    question: "Do you have metal-free dental braces and aligners for adults?",
    category: "Cosmetic",
    answer: "Yes, we specialize in modern teeth alignment systems. We offer Clear Aligners (custom-designed invisible dental trays), which are completely metal-free, removable, and transparent. No wire scraping, zero disruption to speeches, and highly comfortable."
  },
  {
    question: "How often should I undergo a dentist checkup or cancer screening?",
    category: "General",
    answer: "For a standard patient with good oral hygiene, we advise a visit every six months for dental scaling, staining assessment, and routine screening. If you chew tobacco, arecoline, or have structural dental crowns, a routine checkup every 4 months is strongly recommended for early interceptive oral health."
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Class-B Autoclave Sterilization",
    description: "Our core hygiene commitment matches global hospital guidelines. We perform dual chemical-indicator testing on fully wrapped individual surgery kits to guarantee absolute protection from cross-contamination.",
    icon: "Shield"
  },
  {
    title: "Painless Digital Rotary Systems",
    description: "By deploying advanced rotary files, electronic apex locators, and automated delivery, we execute complicated procedures in half the time with minimal patient noise or vibration.",
    icon: "Zap"
  },
  {
    title: "Specialist Diagnostics Training",
    description: "An MDS diagnostic background allows us to detect oral precancers, leukoplakia, and tissue changes that can easily escape basic dentists' general evaluations.",
    icon: "PlusCircle"
  },
  {
    title: "E-Max CAD-CAM Custom Restorations",
    description: "Your crowns, smile alignments, and bridges are milled digitally using computerized scans of your oral cavity, satisfying micrometer adaptation ratios and beautiful shine.",
    icon: "PenTool"
  },
  {
    title: "Quiet Calming Microenvironment",
    description: "To counteract dental dental anxiety, we feature sound-dampening treatment rooms, soothing aromatherapy, soft music, and supportive doctors who explain every single step.",
    icon: "Heart"
  },
  {
    title: "Patient-First Clear Consultation",
    description: "We never push unnecessary dental procedures. You are provided with direct intra-oral camera images of your enamel on a color screen, along with clear options and cost explanations.",
    icon: "Tv"
  }
];
