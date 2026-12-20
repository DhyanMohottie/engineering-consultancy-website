// =====================================================================
// SITE DATA – the engineer's name, qualification and experience are real (supplied by the owner).
// DEMO CONTENT: phone numbers, e-mail, address/city, hours, social links and the map are fictional
// sample data. Replace with the real client information before launch.
// =====================================================================

export const site = {
  name: "LWK Constructions",
  shortName: "LWK Constructions",
  tagline: "Engineering & Building Consultancy",
  footerTagline: "Four Decades of Experience. A Foundation of Engineering Excellence.",
  year: 2026,
  description:
    "Professional engineering and building consultancy led by a qualified Civil Engineer with approximately 40 years of construction industry experience.",

  engineer: {
    name: "L.W Kularathne",
    qualification: "BSc (Hons) in Civil Engineering (University of Peradeniya)",
    experience: "Approximately 40 Years",
    field: "Civil Engineering & Construction Consultancy",
    location: "Sri Lanka",
  },

  contact: {
    person: "L.W Kularathne",
    phoneDisplay: "+94 77 123 4567",
    phoneHref: "tel:+94771234567",
    whatsappNumber: "94771234567", // digits only, used for wa.me
    whatsappDisplay: "+94 77 123 4567",
    email: "info@lwkconstructions.lk",
    city: "Kandy, Sri Lanka",
    hours: "Monday – Saturday, 8:00 AM – 5:00 PM",
  },

  whatsappMessage:
    "Hello, I found your website and would like to inquire about your Engineering and Building Consultancy Services. I have a construction project and would like to discuss my requirements.",

  social: [
    { label: "Facebook", href: "#" }, // DEMO placeholder links
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],

  // Kandy placeholder map (OpenStreetMap embed). Replace with the real business location.
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=80.5900%2C7.2500%2C80.6800%2C7.3300&layer=mapnik&marker=7.2906%2C80.6337",
};

export const whatsappUrl = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact Us", href: "/contact" },
  { label: "About Us", href: "/about" },
  { label: "Make an Inquiry", href: "/inquiry" },
  { label: "Design & Consultation", href: "/design" },
];

export const stats = [
  { value: "40+", label: "Years", text: "Construction Industry Experience", icon: "calendar" },
  { value: "BSc (Hons)", label: "", text: "Civil Engineering Qualification", icon: "graduation" },
  // DEMO: illustrative, editable count
  { value: "5+", label: "Service Areas", text: "Engineering and Building Consultancy", icon: "layers" },
  { value: "Sri Lanka", label: "", text: "Consultancy Service Coverage", icon: "map" },
];

export const whyChooseUs = [
  {
    icon: "calendar",
    title: "Nearly Four Decades of Experience",
    text: "Approximately 40 years of hands-on involvement across the construction industry.",
  },
  {
    icon: "graduation",
    title: "Qualified Civil Engineering Professional",
    text: "Led by an engineer holding a BSc (Hons) degree in Civil Engineering.",
  },
  {
    icon: "layers",
    title: "Comprehensive Consultancy Services",
    text: "Consultancy, supervision, estimates, BOQs, drawings and infrastructure support in one place.",
  },
  {
    icon: "hardhat",
    title: "Practical Construction Knowledge",
    text: "Advice grounded in real site experience, not just theory.",
  },
  {
    icon: "shield",
    title: "Quality-Focused Project Support",
    text: "Careful assessment and inspection to help protect construction quality.",
  },
  {
    icon: "users",
    title: "Personalized Client Consultation",
    text: "Direct, individual attention to the requirements of every project.",
  },
];

export const whyClients = [
  {
    n: "01",
    icon: "calendar",
    title: "Extensive Construction Experience",
    text: "Approximately 40 years of construction industry experience and practical engineering knowledge.",
  },
  {
    n: "02",
    icon: "graduation",
    title: "Qualified Civil Engineer",
    text: "Professional academic qualification in Civil Engineering.",
  },
  {
    n: "03",
    icon: "layers",
    title: "Comprehensive Service Coverage",
    text: "Engineering consultancy, construction supervision, estimates, BOQs, design coordination, and infrastructure-related support.",
  },
  {
    n: "04",
    icon: "shield",
    title: "Quality-Oriented Approach",
    text: "Focus on construction quality, careful assessment, and professional supervision.",
  },
  {
    n: "05",
    icon: "hardhat",
    title: "Practical Engineering Guidance",
    text: "Solutions based on real-world construction knowledge and technical understanding.",
  },
  {
    n: "06",
    icon: "users",
    title: "Personalized Consultancy",
    text: "Professional attention to individual project requirements.",
  },
];

export const processOverview = [
  {
    icon: "message",
    title: "Initial Discussion",
    text: "Understand the client's requirements.",
  },
  {
    icon: "clipboard",
    title: "Project Assessment",
    text: "Review project information and technical requirements.",
  },
  {
    icon: "compass",
    title: "Professional Consultation",
    text: "Provide relevant engineering guidance and recommendations.",
  },
  {
    icon: "handshake",
    title: "Project Support",
    text: "Assist with agreed consultancy, estimation, design coordination, or supervision services.",
  },
];

export const approach = [
  {
    icon: "message",
    title: "Consultation",
    text: "Discuss project requirements and understand the client's objectives.",
  },
  {
    icon: "clipboard",
    title: "Assessment",
    text: "Review available information and identify technical requirements.",
  },
  {
    icon: "compass",
    title: "Planning",
    text: "Provide relevant estimates, technical advice, design coordination, or consultancy recommendations.",
  },
  {
    icon: "handshake",
    title: "Support",
    text: "Deliver the agreed professional consultancy and project support services.",
  },
];

export const values = [
  "Professional Integrity",
  "Engineering Excellence",
  "Quality and Reliability",
  "Practical Solutions",
  "Client Satisfaction",
];

export const inquiryOptions = {
  services: [
    "Engineering Consultancy",
    "Building Construction",
    "Water Supply and Drainage",
    "Estimation and BOQs",
    "Design and Plan Drawing",
    "Design & Consultation",
    "General Inquiry",
  ],
  projectTypes: [
    "Residential Building",
    "Commercial Building",
    "Infrastructure Project",
    "Renovation Project",
    "Water Supply Project",
    "Drainage Project",
    "Other",
  ],
  methods: ["WhatsApp", "Telephone Call", "Email", "In-Person Consultation"],
};
