export type Product = {
  id: string; name: string; category: string; tag: string; badge: string;
  description: string; story: string; price: number; oldPrice: number;
  feel: string; feelOptions: string[]; features: string[]; image: string;
  className: string; depth: string; bestSeller: boolean;
  gallery: string[]; included: string; specificationNote?: string;
  featuredImage?: string; featuredImageAlt?: string; featuredBenefits?: string[]; roomImage?: string;
  layers: { name: string; description: string }[];
};

const latexLayers = [
  { name: 'Climazone fabric', description: 'A breathable fabric cover designed to help maintain an even sleeping climate.' },
  { name: '7-zone natural latex', description: 'Different support zones follow the body’s contours, with cushioning at the shoulders and support through the middle.' },
  { name: 'Open-cell structure', description: 'Naturally responsive latex with an open structure that allows air to circulate.' },
];
const mattress = (id: string, name: string, depth: string, feel: string, price: number, badge: string, bestSeller = false): Product => ({
  id, name, depth, feel, price, oldPrice: Math.round(price / .8 / 10) * 10,
  category: 'Natural latex', tag: '100% NATURAL LATEX', badge, bestSeller,
  description: `${depth} natural latex mattress · ${feel.toLowerCase()} comfort · 7-zone support`,
  story: `${name} pairs ${depth} of natural latex comfort with a ${feel.toLowerCase()} feel. Its seven support zones provide a balance of cushioning and support, while the open-cell latex core and Climazone cover make room for airflow.`,
  feelOptions: [feel], features: ['7-zone support', 'Climazone cover'],
  image: `/images/brochure/${id}.webp`, roomImage: `/images/brochure/${id}.webp`,
  gallery: [`/images/brochure/${id}.webp`, `/images/brochure/${id}-detail.webp`, '/images/brochure/latex-core.webp'],
  className: 'natural-latex', included: '1 mattress. Bed base, headboard and accessories shown are sold separately.',
  layers: latexLayers,
});

// Prices and reference MRPs are illustrative, as authorised for this client preview.
// The brochure’s visible product pages and summary table are the specification source.
export const products: Product[] = [
  mattress('luminous', 'Luminous', '15 cm', 'Medium', 21890, 'Everyday comfort', true),
  mattress('universe', 'Universe', '15 cm', 'Firmer', 23900, 'Firm support'),
  mattress('polaris', 'Polaris', '20 cm', 'Medium', 29000, 'More depth. More comfort.', true),
  mattress('vega', 'Vega', '20 cm', 'Firmer', 31900, 'For a firmer feel', true),
  { ...mattress('sirius', 'Sirius', '20 cm + 5 cm topper', 'Medium', 38900, 'Topper included'), included: '1 mattress and a 5 cm natural latex topper. Bed base and headboard sold separately.' },
  { ...mattress('pegasus', 'Pegasus', '25 cm', 'Firmer', 42900, 'Deepest comfort'), specificationNote: 'Listed as Pegasus in the brochure specification table. Final model name and specification to be confirmed.' },
  { id: 'topper', name: 'Natural Latex Topper', category: 'Toppers', tag: 'AN EXTRA LAYER OF COMFORT', badge: 'The comfort upgrade', description: '5 cm natural latex topper with a Climazone cover.', story: 'Add an extra layer of responsive natural latex comfort to your mattress. The brochure’s optional topper is finished in Climazone fabric with a wrap finish.', price: 8900, oldPrice: 11130, feel: 'Medium', feelOptions: ['Medium'], features: ['5 cm natural latex', 'Climazone cover'], image: '/images/brochure/topper.webp', gallery: ['/images/brochure/topper.webp', '/images/brochure/sirius-detail.webp'], className: 'topper', depth: '5 cm', bestSeller: false, included: '1 latex topper. Mattress and base sold separately.', layers: latexLayers.slice(0,2) },
  { id: 'adjustable', name: 'Adjustable Bed Base', category: 'Adjustable beds', tag: 'COMFORT AT YOUR ANGLE', badge: 'Adjust your comfort', description: 'An electrically adjustable base for flexible everyday comfort.', story: 'Find a comfortable position for reading, resting or relaxing. The adjustable base pairs an upholstered finish with a movable support platform. Mattress compatibility and final electrical specifications must be confirmed before ordering.', price: 49000, oldPrice: 61250, feel: 'Adjustable support', feelOptions: ['Adjustable support'], features: ['Electric adjustment', 'Upholstered base'], image: '/images/brochure/adjustable.webp', gallery: ['/images/brochure/adjustable.webp', '/images/brochure/adjustable-detail.webp'], className: 'adjustable', depth: 'Adjustable base', bestSeller: false, included: '1 adjustable bed base. Mattress and headboard sold separately.', layers: [{ name: 'Adjustable platform', description: 'Change your resting angle with an electrically adjustable support platform.' }, { name: 'Upholstered finish', description: 'A fabric-covered base to complement your bedroom.' }] },
  { id: 'headboard', name: 'Curtis Headboard', category: 'Headboards', tag: 'FINISH YOUR BED', badge: 'The finishing touch', description: 'Upholstered headboard with a simple, contemporary profile.', story: 'Complete your bed with the Curtis headboard. The brochure shows Black, Ink Blue, Linen and Dove Grey upholstery, with traditional strutted or floor-standing mounting options. Ask us to confirm your preferred finish and fit.', price: 6900, oldPrice: 8630, feel: 'Upholstered', feelOptions: ['Upholstered'], features: ['Fabric upholstery', 'Contemporary profile'], image: '/images/brochure/headboard.webp', gallery: ['/images/brochure/headboard.webp'], className: 'headboard', depth: 'Upholstered headboard', bestSeller: false, included: '1 headboard. Bed base and mattress sold separately.', layers: [{ name: 'Fabric finish', description: 'Choose from the brochure’s four fabric colour options, subject to availability.' }, { name: 'Mounting options', description: 'Strutted or floor-standing options; compatibility to be confirmed.' }] },
];
export const bestSellers = products.filter(product => product.bestSeller);
export const categories = ['All products', 'Natural latex', 'Toppers', 'Adjustable beds', 'Headboards'];
export const sizes = [
  { name: 'Single', dimensions: '90 × 190 cm', multiplier: 1 },
  { name: 'Double', dimensions: '135 × 190 cm', multiplier: 1.25 },
  { name: 'King', dimensions: '150 × 200 cm', multiplier: 1.5 },
  { name: 'Super King', dimensions: '180 × 200 cm', multiplier: 1.75 },
];
export type BagItem = { key: string; productId: string; size: string; feel: string; quantity: number };
export const money = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
export const priceFor = (product: Product, size: string) => Math.round(product.price * (sizes.find(option => option.name === size)?.multiplier ?? 1));
export const itemPrice = (item: BagItem) => priceFor(products.find(product => product.id === item.productId)!, item.size);
