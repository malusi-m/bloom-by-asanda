import boxBag from '../assets/products/mini-square-box-bag.png';
import wovenClutch from '../assets/products/bag-desctiption.png';
import quiltedSatchel from '../assets/products/bag-desctiption (1).png';
import crocTote from '../assets/products/bag-desctiption (2).png';
import buckleShoulderBag from '../../media/hero_bag-2.png';

export type ProductCategory = 'tote' | 'crossbody' | 'mini' | 'clutch' | 'sale';

export interface ColorOption {
  name: string;
  hex: string;
}

// Named to match the site's own design tokens (src/App.css --color-*) so a
// customer sees "Burgundy" instead of a hex code, and it stays in sync with
// the brand palette.
const CREAM: ColorOption = { name: 'Cream', hex: '#F2EDE8' };
const BARK: ColorOption = { name: 'Bark', hex: '#1E1510' };
const GOLD: ColorOption = { name: 'Gold', hex: '#C9A96E' };
const BURGUNDY: ColorOption = { name: 'Burgundy', hex: '#4A051A' };
const ESPRESSO: ColorOption = { name: 'Espresso', hex: '#2C2520' };
const PINK: ColorOption = { name: 'Pink', hex: '#DA7896' };

export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  category: ProductCategory[];
  badge?: 'Best Seller' | 'New' | 'Limited Stock' | 'Sale';
  colors: ColorOption[];
  description: string;
}

export const products: Product[] = [
  {
    id: 'antique-box-bag',
    name: 'Antique Box Bag',
    image: boxBag,
    price: 950,
    category: ['mini'],
    badge: 'Best Seller',
    colors: [CREAM, BARK, GOLD],
    description:
      'A structured canvas-and-leather box bag with a detachable strap, brass zip pulls and a roomy, zip-top compartment. Perfect for everyday errands or a polished evening out.',
  },
  {
    id: 'woven-crossbody-clutch',
    name: 'Woven Crossbody Clutch',
    image: wovenClutch,
    price: 850,
    category: ['crossbody', 'clutch'],
    badge: 'New',
    colors: [BURGUNDY, BARK, ESPRESSO],
    description:
      'Hand-woven burgundy leather in a sleek clutch silhouette, complete with a slim adjustable crossbody strap and a signature gold clasp.',
  },
  {
    id: 'quilted-top-handle-satchel',
    name: 'Quilted Top-Handle Satchel',
    image: quiltedSatchel,
    price: 1200,
    category: ['tote'],
    badge: 'Best Seller',
    colors: [BARK, BURGUNDY, ESPRESSO],
    description:
      'A diamond-quilted satchel finished with a rigid top handle and a removable shoulder strap, made from soft-touch vegan leather.',
  },
  {
    id: 'crocodile-pattern-tote',
    name: 'Crocodile Pattern Tote',
    image: crocTote,
    price: 1100,
    category: ['tote'],
    badge: 'Limited Stock',
    colors: [BARK, ESPRESSO],
    description:
      'Croc-embossed structured tote with a gleaming chain-link strap and squared silhouette that carries a laptop and daily essentials with ease.',
  },
  {
    id: 'cognac-buckle-shoulder-bag',
    name: 'Cognac Buckle Shoulder Bag',
    image: buckleShoulderBag,
    price: 980,
    category: ['crossbody'],
    colors: [GOLD, BARK],
    description:
      'A pebbled-leather shoulder bag in warm cognac with a sculpted buckle clasp and adjustable strap for an effortless day-to-night look.',
  },
  {
    id: 'box-bag-noir',
    name: 'Box Bag — Noir Edition',
    image: boxBag,
    price: 890,
    compareAtPrice: 1050,
    category: ['mini', 'sale'],
    badge: 'Sale',
    colors: [BARK, GOLD],
    description:
      'The Antique Box Bag in a deeper, night-out palette — same structured shape, same detachable strap, dressed down in matte black.',
  },
  {
    id: 'woven-clutch-mini',
    name: 'Mini Woven Clutch',
    image: wovenClutch,
    price: 650,
    category: ['mini', 'clutch'],
    colors: [BURGUNDY, PINK],
    description:
      'A scaled-down take on our woven crossbody, sized for evenings out with just the essentials — cards, keys and a lipstick.',
  },
  {
    id: 'satchel-espresso',
    name: 'Espresso Quilted Satchel',
    image: quiltedSatchel,
    price: 1080,
    compareAtPrice: 1200,
    category: ['tote', 'sale'],
    badge: 'Sale',
    colors: [ESPRESSO, BARK],
    description:
      'Our best-selling quilted satchel in a rich espresso tone — the same rigid top handle and removable strap, warmed up for autumn.',
  },
  {
    id: 'croc-tote-mini',
    name: 'Mini Crocodile Tote',
    image: crocTote,
    price: 780,
    category: ['mini', 'crossbody'],
    badge: 'New',
    colors: [BARK],
    description:
      'A pared-back version of our crocodile tote with a shortened chain strap, sized for a phone, cards and keys.',
  },
  {
    id: 'buckle-shoulder-clutch',
    name: 'Buckle Shoulder Clutch',
    image: buckleShoulderBag,
    price: 760,
    compareAtPrice: 890,
    category: ['clutch', 'sale'],
    badge: 'Sale',
    colors: [GOLD],
    description:
      'The Cognac Buckle Bag reimagined as a slimmer clutch, strap included for when you want your hands free.',
  },
];

export const categoryLabels: { key: 'all' | ProductCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'tote', label: 'Tote' },
  { key: 'crossbody', label: 'Crossbody' },
  { key: 'mini', label: 'Mini' },
  { key: 'clutch', label: 'Clutches' },
  { key: 'sale', label: 'Sale' },
];
