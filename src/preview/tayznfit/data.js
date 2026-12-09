// Dummy data for the TayznFIT preview. Product names and page copy mirror the real
// site; every lead, email, phone number and content row below is invented.
export const A = (f) => `/projects/tayznfit/assets/${f}`;

export const CONTACT = {
  email: 'info@example.com',
  whatsapp: '+92 300 0000000',
  location: 'Sialkot, Pakistan',
};

export const slugify = (t) => t.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const categories = [
  {
    id: 'activewear', name: 'Activewear', title: 'Activewear',
    cardTitle: 'Activewear', image: A('cat-activewear.jpg'), position: 'center top',
    text: 'Performance-driven apparel designed for training and movement.',
    h1: 'Custom Activewear for Brands and Training',
    intro: 'Explore activewear styles for training collections and private-label briefs. Choose a product to review its current details, then share your fit, material, colour, sizing, and branding requirements for a quote.',
    description: 'Explore custom activewear styles including sports bras, jackets, tops, leggings, joggers, shorts, and polos. Share your fit, fabric, and branding requirements.',
    facts: [['MOQ', '30 pieces / style'], ['Sizes', 'XS to 4XL'], ['Lead time', 'Sample first, then bulk'], ['Branding', 'Print, embroidery & labels']],
    related: ['sportswear'],
    faqs: [
      ['Which activewear styles can I explore?', 'The current collection includes sports bras, athletic jackets, tank tops, t-shirts, hoodies, leggings, joggers, shorts, and polo shirts.'],
      ['Can I share my own sizing or tech pack?', 'Yes. Include your size chart, measurements, sketches, or tech pack with your inquiry so the requirements can be reviewed.'],
      ['What details should I include for a quote?', 'Share the product style, estimated quantity, size range, material preferences, colours, branding, and destination.'],
      ['Can products be customized with my branding?', 'Branding requirements can be discussed. Include your logo artwork, preferred placement, labels, and packaging needs in the brief.'],
    ],
  },
  {
    id: 'sportswear', name: 'Sportswear', title: 'Sportswear & Teamwear',
    cardTitle: 'Sportswear & Teamwear', image: A('cat-sportswear.jpg'), position: 'center center',
    text: 'Functional sports apparel built for performance and comfort.',
    h1: 'Custom Sportswear for Teams, Clubs, and Brands',
    intro: 'Browse the sportswear collection for team, training, and competition briefs. Review the listed styles and share your sport, garment requirements, artwork, sizing, quantities, and branding needs.',
    description: 'Browse sportswear styles for teams, clubs, and brands, including football kits, training wear, tracksuits, uniforms, combat, cycling, and basketball.',
    facts: [['MOQ', '30 pieces / style'], ['Sizes', 'Youth to adult'], ['Lead time', 'Sample first, then bulk'], ['Branding', 'Sublimation, print & embroidery']],
    related: ['activewear', 'gloves'],
    faqs: [
      ['Which sportswear products are listed?', 'The current collection lists football and soccer wear, training and team wear, tracksuits, sports uniforms, boxing and combat wear, cycling, and basketball.'],
      ['Can team names and numbers be included?', 'Share roster details, artwork, names, numbers, sponsor marks, and placement preferences for review with your project brief.'],
      ['What information helps prepare a sportswear quote?', 'Include the sport, styles, quantities, size range, colour references, artwork, branding, and shipping destination.'],
      ['Can you review a team design or reference?', 'Yes. Attach your design files, sketches, reference images, or existing specifications when submitting an inquiry.'],
    ],
  },
  {
    id: 'gloves', name: 'Gloves', title: 'Gloves',
    cardTitle: 'Gloves', image: A('cat-gloves.jpg'), position: 'center center',
    text: 'Performance sports gloves designed for grip, protection and durability.',
    h1: 'Custom Sports Gloves for Training and Play',
    intro: 'Explore glove styles for training, boxing, goalkeeping, outdoor use, and football. Select a product to review its listed construction details, then share your application, sizing, material, and branding requirements.',
    description: 'Explore gym, boxing, goalkeeper, winter, and football gloves. Review product details and share your intended use, fit, material, and branding requirements.',
    facts: [['MOQ', '30 pairs / style'], ['Sizes', 'Youth to adult'], ['Lead time', 'Sample first, then bulk'], ['Branding', 'TPU, print, labels & packaging']],
    related: ['sportswear'],
    faqs: [
      ['Which glove styles are in the current collection?', 'The listed range includes gym gloves, boxing gloves, goalkeeper gloves, winter gloves, and football gloves.'],
      ['What should I include when requesting a glove quote?', 'Share glove type, intended use, estimated quantity, size range, material preferences, artwork, and destination.'],
      ['Can I provide a fit or construction reference?', 'Yes. Include measurements, sample references, sketches, or technical documents so the glove requirements can be reviewed.'],
      ['Can gloves include custom branding?', 'Branding can be discussed for the requested style. Provide artwork, preferred logo locations, labels, and packaging details.'],
    ],
  },
];

export const getCategory = (id) => categories.find((c) => c.id === id);

const aw = (title, display, img, desc, hero) => ({ category: 'activewear', title, display, image: A(img), hero: hero && A(hero), description: desc });
const sw = (title, display, img, desc) => ({ category: 'sportswear', title, display, image: A(img), description: desc });
const gl = (title, display, img, desc) => ({ category: 'gloves', title, display, image: A(img), description: desc });

export const products = [
  aw("Women's Sports Bras", "Custom Women's Sports Bras", 'p-sports-bra.jpg', 'Custom sports bras developed around your preferred fit, fabric and branding direction.'),
  aw('Custom Athletic Jackets', 'Custom Athletic Jackets', 'p-jacket.jpg', 'Custom athletic jackets developed around your preferred fit, fabric and branding direction.'),
  aw('Custom Tank Tops', 'Custom Workout Tank Tops', 'p-tank-top.jpg', 'Custom workout tank tops developed around your preferred fit, fabric and branding direction.'),
  aw('Custom T-Shirts', 'Custom Gym T-Shirts', 'p-t-shirt.jpg', 'Custom gym T-shirts developed around your preferred fit, fabric and branding direction.'),
  aw('Custom Leggings', 'Custom Activewear Leggings', 'p-leggings.jpg', 'Custom leggings developed around your preferred fit, fabric and branding direction.', 'leggings-hero.jpg'),
  aw('Custom Joggers', 'Custom Joggers', 'p-joggers.jpg', 'Custom joggers developed around your preferred fit, fabric and branding direction.'),
  aw('Custom Shorts', 'Custom Shorts', 'p-shorts.jpg', 'Custom training shorts developed around your preferred fit, fabric and branding direction.'),
  aw('Custom Polo Shirts', 'Custom Performance Polo Shirts', 'p-polo.jpg', 'Custom polo shirts developed around your preferred fit, fabric and branding direction.'),
  aw('Custom Hoodies', 'Custom Hoodies', 'p-hoodie.jpg', 'Custom hoodies developed in the fabric, weight, fit, colour and branding direction that suits your collection.'),
  sw('Football & Soccer Wear', 'Custom Soccer Jerseys & Football Kits', 's-football.jpg', 'Custom football and soccer kits developed around your team colours, fit and branding direction.'),
  sw('Training & Team Wear', 'Custom Training Apparel & Teamwear', 's-training.jpg', 'Custom training and teamwear developed around your team requirements and branding direction.'),
  sw('Tracksuits & Warm Up', 'Custom Tracksuits & Warm-Up Suits', 's-tracksuits.jpg', 'Custom tracksuits and warm-up wear developed around your preferred fit, fabric and branding direction.'),
  sw('Custom Sports Uniforms', 'Custom Sports Uniforms', 's-uniforms.jpg', 'Custom sports uniforms developed around your team, club or academy requirements.'),
  sw('Boxing & Combat', 'Custom Boxing & MMA Apparel', 's-boxing.jpg', 'Custom boxing and combat sportswear developed around your preferred fit, fabric and branding direction.'),
  sw('Cycling', 'Custom Cycling Jerseys & Bib Shorts', 's-cycling.jpg', 'Custom cycling apparel developed around your preferred fit, fabric and branding direction.'),
  sw('Basketball', 'Custom Basketball Uniforms & Jerseys', 's-basketball.jpg', 'Custom basketball jerseys and shorts developed around your team colours, fit and branding direction.'),
  gl('Gym Gloves', 'Custom Gym & Weightlifting Gloves', 'g-gym.jpg', 'Custom gym gloves developed around your preferred fit, materials and branding direction.'),
  gl('Boxing Gloves', 'Custom Boxing Gloves', 'g-boxing.jpg', 'Custom boxing gloves developed around your preferred fit, materials and branding direction.'),
  gl('Goalkeeper Gloves', 'Custom Goalkeeper Gloves', 'g-goalkeeper.jpg', 'Custom goalkeeper gloves developed around your preferred fit, materials and branding direction.'),
  gl('Winter Gloves', 'Custom Winter Sports Gloves', 'g-winter.jpg', 'Custom winter gloves developed around your preferred fit, materials and branding direction.'),
  gl('Football Gloves', 'Custom Football Receiver Gloves', 'g-football.jpg', 'Custom football gloves developed around your preferred fit, materials and branding direction.'),
].map((p) => ({ ...p, slug: slugify(p.title) }));

export const homeFaq = [
  ['What is your minimum order quantity (MOQ)?', 'MOQ starts from 30 pieces per style. Final quantity depends on the product, colourway and specification.'],
  ['How long does sampling and bulk production take?', 'Sampling takes 7 to 10 working days and bulk production 3 to 4 weeks, confirmed in your quotation.'],
  ['Can buyers provide their own designs, tech packs, and logos?', 'Yes. You can provide sketches, tech packs, reference photos or physical samples, and specify logo placement by screen printing, embroidery or heat transfer.'],
  ['What are the charges for pre-production samples?', 'Sample cost depends on the style and materials, and is quoted before development starts.'],
  ['What are your standard payment terms?', 'Please contact us for payment terms. We confirm them with your quotation.'],
  ['How is international shipping handled?', 'We ship to the USA, UK, EU, Middle East and Australia. Shipping method and terms are agreed per order, and export documentation is prepared for you.'],
  ['Do you offer complete private label branding and packaging?', 'Yes. We support woven and printed labels, care labels, hangtags, polybags and branded packaging, and apply your logo by embroidery, screen printing, heat transfer or sublimation.'],
  ['How do I request a quote?', 'Use our Request a Quote form or contact us directly with your product concept, estimated quantities, tech packs or reference photos, and required delivery date.'],
];

export const mfgSteps = [
  ['01', 'Tech Packs & Sizing', 'Design & Blueprints', 'We turn your designs, measurements and references into a clear specification before sampling.'],
  ['02', 'Pattern Making & Cutting', 'Pattern & Grading', 'Patterns are prepared and graded across your size range, then material is cut to your approved sample.'],
  ['03', 'Fabric & Material Sourcing', 'Textile Engineering', 'We help select fabrics and materials that suit your product, budget and branding.'],
  ['04', 'Garment Construction', 'Stitching & Finishing', 'Garments are stitched and finished to the specification and sample you approved.'],
  ['05', 'Seams & Finishing', 'Structural Seaming', 'Seam type and finishing are matched to the style, from durable stitched seams to clean bonded finishes.'],
  ['06', 'Private Label Branding & Packaging', 'Branding & Export Packing', 'Labels, hangtags, logo application and packaging are applied as agreed, then packed for export.'],
].map(([step, title, phase, description], i) => ({ step, title, phase, description, image: A(`step-${i + 1}.jpg`) }));

export const COUNTRIES = ['Australia', 'Austria', 'Belgium', 'Canada', 'Denmark', 'France', 'Germany', 'Ireland', 'Italy', 'Netherlands', 'New Zealand', 'Norway', 'Pakistan', 'Qatar', 'Saudi Arabia', 'Spain', 'Sweden', 'Switzerland', 'United Arab Emirates', 'United Kingdom', 'United States'];

/* ---------------- Admin dummy data ---------------- */
export const STATUS = ['pending', 'contacted', 'in_progress', 'done', 'closed'];
export const STATUS_LABEL = { pending: 'Pending', contacted: 'Contacted', in_progress: 'In progress', done: 'Done', closed: 'Closed' };

const L = (id, type, status, name, company, email, phone, country, product, selectedProduct, quantity, files, date, extra = {}) =>
  ({ id, type, status, name, company, email, phone, country, product, selectedProduct, quantity, attachmentCount: files, createdAt: date, ...extra });

export const leads = [
  L(148, 'quote', 'pending', 'Oliver Bennett', 'Northside Boxing Club', 'oliver@northside-demo.co.uk', '+44 7700 900118', 'United Kingdom', 'Sportswear & Teamwear', 'Custom Boxing & MMA Apparel', '120', 3, '24 Nov 2026, 18:42', { targetDate: '2027-02-15', customization: 'Black/red satin shorts, club crest embroidered on left leg, woven waistband label, individual polybags.', message: 'Looking for a first run of fight shorts and matching tees for the club shop.', sourcePage: '/products/sportswear/categories/boxing-and-combat' }),
  L(147, 'quote', 'pending', 'Hannah Schmidt', 'Kraftwerk Athletics GmbH', 'h.schmidt@kraftwerk-demo.de', '+49 151 0000 2231', 'Germany', 'Activewear', 'Custom Activewear Leggings', '300', 2, '24 Nov 2026, 11:05'),
  L(146, 'quote', 'in_progress', 'Marcus Reid', 'Peak Form Fitness', 'marcus@peakform-demo.com', '+1 512 555 0147', 'United States', 'Activewear', 'Custom Gym T-Shirts', '500', 4, '23 Nov 2026, 21:17'),
  L(145, 'quote', 'contacted', 'Aisha Rahman', 'Dune Runners FC', 'aisha@dunerunners-demo.ae', '+971 50 000 4410', 'United Arab Emirates', 'Sportswear & Teamwear', 'Custom Soccer Jerseys & Football Kits', '220', 1, '22 Nov 2026, 14:39'),
  L(144, 'quote', 'pending', 'Liam O’Connor', 'Galway Gaels Academy', 'liam@gaels-demo.ie', '+353 85 000 1290', 'Ireland', 'Gloves', 'Custom Goalkeeper Gloves', '80', 0, '21 Nov 2026, 09:58'),
  L(143, 'quote', 'done', 'Sophie Martin', 'Studio Élan Paris', 'sophie@elan-demo.fr', '+33 6 00 00 47 12', 'France', 'Activewear', "Custom Women's Sports Bras", '250', 5, '19 Nov 2026, 16:22'),
  L(142, 'quote', 'in_progress', 'Jack Thompson', 'Coastline Cycling Co.', 'jack@coastline-demo.com.au', '+61 400 000 381', 'Australia', 'Sportswear & Teamwear', 'Custom Cycling Jerseys & Bib Shorts', '150', 2, '18 Nov 2026, 07:45'),
  L(141, 'quote', 'closed', 'Noah Fischer', 'Alpen Outdoor', 'noah@alpen-demo.ch', '+41 79 000 22 10', 'Switzerland', 'Gloves', 'Custom Winter Sports Gloves', '60', 0, '16 Nov 2026, 13:30'),
  L(140, 'quote', 'contacted', 'Emma de Vries', 'Rotterdam Hoops', 'emma@hoops-demo.nl', '+31 6 0000 7781', 'Netherlands', 'Sportswear & Teamwear', 'Custom Basketball Uniforms & Jerseys', '90', 1, '15 Nov 2026, 10:12'),
  L(139, 'quote', 'done', 'Daniel Okafor', 'IronWorks Gym', 'daniel@ironworks-demo.ca', '+1 416 555 0193', 'Canada', 'Gloves', 'Custom Gym & Weightlifting Gloves', '200', 2, '13 Nov 2026, 19:04'),
  L(88, 'inquiry', 'pending', 'Fatima Al-Sayed', 'Riyadh Ladies Fitness', 'fatima@rlf-demo.sa', '+966 55 000 0912', 'Saudi Arabia', 'Activewear', null, null, 0, '24 Nov 2026, 16:20'),
  L(87, 'inquiry', 'contacted', 'Ryan Walsh', 'Walsh Sports Retail', 'ryan@walsh-demo.co.uk', '+44 7700 900422', 'United Kingdom', 'Sportswear & Teamwear', null, '400', 0, '22 Nov 2026, 12:48'),
  L(86, 'inquiry', 'pending', 'Chloe Nguyen', 'MoveWell Pilates', 'chloe@movewell-demo.com', '+1 206 555 0110', 'United States', 'Activewear', null, null, 0, '20 Nov 2026, 08:31'),
  L(85, 'inquiry', 'done', 'Erik Lindqvist', 'Nordic Grip AB', 'erik@nordicgrip-demo.se', '+46 70 000 41 07', 'Sweden', 'Gloves', null, '150', 0, '17 Nov 2026, 15:55'),
];

export const contentRows = [
  { id: 12, title: 'How Much Does It Cost to Manufacture Custom Activewear?', type: 'guide', status: 'published', keyword: 'activewear manufacturing cost', published: '18 Nov 2026', updated: '22 Nov 2026', category: 'activewear', slug: 'activewear-manufacturing-cost' },
  { id: 11, title: 'What Is a Tech Pack and Why Your Manufacturer Needs One', type: 'guide', status: 'published', keyword: 'tech pack for clothing', published: '11 Nov 2026', updated: '11 Nov 2026', category: 'general', slug: 'what-is-a-tech-pack' },
  { id: 10, title: 'Sublimation vs Screen Print for Team Kits', type: 'guide', status: 'draft', keyword: 'sublimation vs screen printing', published: '—', updated: '24 Nov 2026', category: 'sportswear', slug: 'sublimation-vs-screen-print' },
  { id: 9, title: 'MOQ Explained: Starting a Clothing Brand With 30 Pieces', type: 'guide', status: 'published', keyword: 'low moq clothing manufacturer', published: '04 Nov 2026', updated: '09 Nov 2026', category: 'general', slug: 'low-moq-clothing-manufacturer' },
  { id: 8, title: 'Academy Football Kits: From Brief to Delivery in 5 Weeks', type: 'case_study', status: 'published', keyword: 'custom football kits academy', published: '28 Oct 2026', updated: '30 Oct 2026', category: 'sportswear', slug: 'academy-football-kits' },
  { id: 7, title: 'Private Label Gym Gloves for a Fitness Chain', type: 'case_study', status: 'draft', keyword: 'private label gym gloves', published: '—', updated: '21 Nov 2026', category: 'gloves', slug: 'private-label-gym-gloves' },
  { id: 6, title: 'Custom Boxing Gloves Manufacturer in Sialkot', type: 'landing', status: 'published', keyword: 'boxing gloves manufacturer', published: '20 Oct 2026', updated: '02 Nov 2026', category: 'gloves', slug: 'boxing-gloves-manufacturer' },
  { id: 5, title: 'Choosing Fabric for Leggings: Nylon vs Polyester Blends', type: 'guide', status: 'archived', keyword: 'best fabric for leggings', published: '02 Oct 2026', updated: '15 Oct 2026', category: 'activewear', slug: 'fabric-for-leggings' },
];

export const CONTENT_TYPE = {
  guide: { label: 'Guide', plural: 'Guides', base: '/guides' },
  case_study: { label: 'Case study', plural: 'Case studies', base: '/case-studies' },
  landing: { label: 'Landing page', plural: 'Landing pages', base: '/solutions' },
};
