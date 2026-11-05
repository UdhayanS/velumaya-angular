/**
 * All site content lives here. Original copy comes from the old velumaya site,
 * re-worded for Saudi Arabia. Items marked NEW are additions for the redesign.
 */

export const SITE = {
  name: 'Velumaya Logistics Company',
  brand: 'Velu Maya',
  url: 'https://www.velumaya.com',
  email: 'info@velumaya.com',
  linkedin: 'https://www.linkedin.com/company/velumaya-logistics/',
  // TODO: the old site only had a UAE (+971) number. Add the Saudi number here, e.g. '+966 5X XXX XXXX'.
  phone: '' as string,
  city: 'Dammam',
  country: 'Saudi Arabia',
  location: 'Dammam, Saudi Arabia',
  mapQuery: 'Dammam, Saudi Arabia',
  year: new Date().getFullYear(),
};

export const NAV = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Team', path: '/team' },
  { label: 'FAQ', path: '/faq' },
];

export const HERO = {
  eyebrow: 'Saudi Arabia',
  title: 'Reliable Logistics & Manpower Consulting in Saudi Arabia',
  subtitle: 'Dependable logistics support and workforce solutions for businesses across the Kingdom.',
};

export const ABOUT = {
  eyebrow: 'About Us',
  title: 'About Velumaya Logistics Company',
  paragraphs: [
    'Velumaya Logistics Company is a Saudi Arabia-based logistics and manpower consulting company committed to helping businesses operate efficiently and scale with confidence. We partner with organizations across the Kingdom to deliver dependable logistics support and workforce solutions tailored to real operational needs.',
    'With a strong understanding of Saudi regulations and industry practices, we provide services that are practical, compliant, and results-driven.',
  ],
  badge: 'Saudi Arabia',
  // NEW
  points: ['Nationwide coordination', 'Compliance-first approach', 'Tailored to your operation', 'Responsive, transparent service'],
};

export const HIGHLIGHTS = [
  {
    icon: 'truck',
    title: 'Reliable Logistics Support',
    text: 'End-to-end logistics coordination ensuring timely deliveries, smooth operations, and supply chain efficiency across Saudi Arabia.',
  },
  {
    icon: 'users',
    title: 'Professional Manpower Solutions',
    text: 'Skilled and semi-skilled manpower solutions designed to meet operational demands across multiple industries.',
  },
  {
    icon: 'shield',
    title: 'Trusted & Compliant',
    text: 'Aligned with Saudi regulations, delivering transparent, reliable, and long-term service partnerships.',
  },
];

export const SERVICES = [
  {
    num: '01',
    icon: 'truck',
    image: 'images/logistic.png',
    title: 'General Land Transportation',
    text: 'Reliable and efficient domestic and cross-border road transportation solutions for all types of cargo, ensuring safe handling, timely delivery, and seamless logistics operations.',
    bullets: ['Domestic & cross-border road freight', 'Safe cargo handling & tracking', 'Timely, seamless delivery'],
  },
  {
    num: '02',
    icon: 'crane',
    image: 'images/engineer.png',
    title: 'Heavy Lift & Project Cargo',
    text: 'Specialized transportation for oversized, heavy, and complex cargo. We provide customized transport planning, route surveys, engineering solutions, and specialized trailers.',
    bullets: ['Oversized & heavy cargo transport', 'Route surveys & engineering solutions', 'Specialized trailer arrangements'],
  },
  {
    num: '03',
    icon: 'wind',
    image: 'images/call.png',
    title: 'Renewable Energy Logistics',
    text: 'Comprehensive logistics solutions for renewable energy projects, particularly wind farms — covering blades, towers, nacelles, and all oversized wind turbine components.',
    bullets: ['Wind turbine component transport', 'Blades, towers & nacelles handling', 'End-to-end wind farm logistics'],
  },
  {
    num: '04',
    icon: 'gear',
    image: 'images/conversation.png',
    title: 'Equipment Rental',
    text: 'A comprehensive range of specialized logistics and lifting equipment for short- and long-term rental, including cranes, trailers, forklifts, boom trucks, and rigging tools.',
    bullets: ['Cranes, trailers & forklifts', 'Boom trucks & block cranes', 'Professional rigging equipment'],
  },
  {
    num: '05',
    icon: 'globe',
    image: 'images/logistic.png',
    title: 'Freight Forwarding',
    text: 'Integrated international freight forwarding by air, sea, and land. We manage shipping documentation, customs clearance, cargo coordination, and multimodal transportation.',
    bullets: ['Air, sea & land freight', 'Customs clearance & documentation', 'Multimodal cargo coordination'],
  },
  {
    num: '06',
    icon: 'warehouse',
    image: 'images/engineer.png',
    title: 'Warehousing & Distribution',
    text: 'Secure, flexible, and scalable warehousing solutions covering cargo storage, inventory management, handling, distribution, and value-added logistics support.',
    bullets: ['Cargo storage & inventory management', 'Flexible short & long-term solutions', 'Distribution & value-added support'],
  },
  {
    num: '07',
    icon: 'arrow',
    image: 'images/call.png',
    title: 'Last-Mile Delivery',
    text: 'Reliable and efficient final-stage delivery solutions ensuring cargo reaches its destination safely and on schedule, with specialized handling for complex shipments.',
    bullets: ['Time-sensitive final delivery', 'Specialized cargo handling', 'Real-time delivery coordination'],
  },
  {
    num: '08',
    icon: 'jack',
    image: 'images/conversation.png',
    title: 'Heavy Equipment Jacking & Skidding',
    text: 'Precision positioning and relocation of heavy machinery using advanced hydraulic jacking and skidding systems, even in confined, restricted, and challenging environments.',
    bullets: ['Hydraulic jacking & skidding systems', 'Heavy machinery relocation', 'Confined-space & complex environments'],
  },
];

// Industries from the old marquee / FAQ, shown as a carousel. NEW: descriptions.
export const INDUSTRIES = [
  { icon: 'box', title: 'Logistics & Supply Chain', text: 'Planning, transport and distribution coordination.', image: 'images/truck-shipping-port.jpg', pos: 'center' },
  { icon: 'building', title: 'Construction', text: 'Reliable manpower and material movement for projects.', image: 'images/logistics-professional-overseeing-trucking-fleet.jpg', pos: 'left center' },
  { icon: 'gear', title: 'Manufacturing', text: 'Workforce and inbound/outbound logistics for plants.', image: 'images/transport-logistics-concept.jpg', pos: 'right center' },
  { icon: 'cart', title: 'Retail & Distribution', text: 'Timely replenishment across stores and warehouses.', image: 'images/truck-shipping-port.jpg', pos: 'left center' },
  { icon: 'wrench', title: 'Facilities Management', text: 'Skilled teams to keep facilities running smoothly.', image: 'images/logistics-professional-overseeing-trucking-fleet.jpg', pos: 'right center' },
  { icon: 'briefcase', title: 'Corporate Services', text: 'Flexible workforce and support for growing companies.', image: 'images/transport-logistics-concept.jpg', pos: 'left center' },
];

// NEW
export const PROCESS = [
  { icon: 'chat', title: 'Consult', text: 'We listen to your operational needs, volumes and timelines.' },
  { icon: 'clipboard', title: 'Plan', text: 'A practical, compliant plan with clear scope and responsibilities.' },
  { icon: 'truck', title: 'Deploy', text: 'Logistics and manpower mobilised quickly to where you need them.' },
  { icon: 'chart', title: 'Support & Improve', text: 'Ongoing coordination and regular review to keep improving.' },
];

// NEW
export const WHY = [
  { icon: 'shield', title: 'Regulation-aware', text: 'We work within Saudi labour and logistics requirements so you can focus on your business.' },
  { icon: 'clock', title: 'Responsive', text: 'Enquiries are reviewed and answered promptly by the people who will do the work.' },
  { icon: 'target', title: 'Tailored', text: 'No one-size-fits-all packages: each solution is built around your operation.' },
  { icon: 'globe', title: 'Local & regional reach', text: 'Coordination across Saudi cities and industrial hubs, and beyond when needed.' },
];

// NEW: service areas (please confirm the list)
export const COVERAGE = ['Riyadh', 'Jeddah', 'Dammam', 'Makkah', 'Madinah', 'Jubail', 'Yanbu', 'Khobar'];

export const TEAM = {
  eyebrow: 'Leadership',
  title: 'Meet Our Team',
  subtitle: 'The visionary minds driving Velumaya Logistics forward with passion and expertise',
  members: [
    {
      name: 'Sabariganth Raja',
      role: 'Founder & Managing Director',
      image: 'images/sabari-img.jpg',
      bio: [
        'With a strong focus on innovation, reliability, and customer-centric growth, Sabariganth Raja leads Velumaya with a clear vision for building trusted logistics and business solutions.',
        'His leadership blends strategic thinking with a hands-on approach to delivering excellence across every engagement.',
      ],
    },
  ],
};

export const FAQS = [
  {
    q: 'What services does Velumaya Logistics Company provide?',
    a: 'We provide professional logistics services and manpower consulting solutions to businesses across Saudi Arabia. Our offerings include transportation coordination, logistics planning, supply chain support, and workforce management.',
  },
  {
    q: 'Do you offer customized logistics and manpower solutions?',
    a: 'Yes. We work closely with each client to understand their operational needs and deliver tailored logistics and manpower solutions that are practical, efficient, and cost-effective.',
  },
  {
    q: 'Which industries do you serve?',
    a: 'We serve a wide range of industries including logistics and supply chain, construction, manufacturing, retail and distribution, facilities management, and corporate services.',
  },
  {
    q: 'How can I request a quote or consultation?',
    a: 'You can contact us via phone or email, or submit your enquiry through our website contact form. Our team will review your requirements and respond promptly.',
  },
  // NEW
  {
    q: 'Which areas of Saudi Arabia do you cover?',
    a: 'We support clients in major cities and industrial hubs across the Kingdom, including Riyadh, Jeddah and Dammam. Tell us your location and we will confirm how we can support you.',
  },
];

export const CTA = {
  text: 'Ready to move your business forward?',
  sub: 'Tell us about your logistics and manpower requirements — we respond promptly.',
};

export const CONTACT = {
  eyebrow: 'Get In Touch',
  title: 'Contact Us',
  subtitle: "Let's discuss your logistics and manpower requirements",
  text: 'Velumaya Logistics Company is here to support your business with reliable logistics services and professional manpower consulting solutions. Reach out to us using the form, and our team will respond promptly.',
};

export const ENQUIRY_TYPES = [
  'General Land Transportation',
  'Heavy Lift & Project Cargo',
  'Renewable Energy Logistics',
  'Equipment Rental',
  'Freight Forwarding',
  'Warehousing & Distribution',
  'Last-Mile Delivery',
  'Heavy Equipment Jacking & Skidding',
  'Other',
];
