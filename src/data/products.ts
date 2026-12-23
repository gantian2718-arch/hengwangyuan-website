import { Product, ProductCategory } from '@/types';

export const products: Product[] = [
  // ===== Stainless Steel Drawn Plates =====
  // 300×400mm
  {
    id: '300x400-perforated',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '300×400mm Perforated Plate',
    dimensions: '300×400mm',
    type: 'Perforated',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/300x400-perforated.webp', width: 836, height: 533 },
      { material: '304', image: '/images/products-webp/300x400-perforated.webp', width: 836, height: 533 },
      { material: '410', image: '/images/products-webp/300x400-perforated.webp', width: 836, height: 533 },
    ],
    description: 'Commercial grade stainless steel perforated plate, ideal for steamers and food service equipment.',
  },
  {
    id: '300x400-solid',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '300×400mm Solid Plate',
    dimensions: '300×400mm',
    type: 'Solid',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/300x400-solid.webp', width: 893, height: 520 },
      { material: '304', image: '/images/products-webp/300x400-solid.webp', width: 893, height: 520 },
      { material: '410', image: '/images/products-webp/300x400-solid.webp', width: 893, height: 520 },
    ],
    description: 'Solid stainless steel drawn plate for commercial kitchen applications requiring a smooth surface.',
  },

  // 350×450mm
  {
    id: '350x450-perforated',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '350×450mm Perforated Plate',
    dimensions: '350×450mm',
    type: 'Perforated',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/350x450-perforated.webp', width: 870, height: 539 },
      { material: '304', image: '/images/products-webp/350x450-perforated.webp', width: 870, height: 539 },
      { material: '410', image: '/images/products-webp/350x450-perforated.webp', width: 870, height: 539 },
    ],
    description: 'Medium format perforated stainless steel plate for commercial steamers and food processing.',
  },
  {
    id: '350x450-solid',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '350×450mm Solid Plate',
    dimensions: '350×450mm',
    type: 'Solid',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/350x450-solid.webp', width: 893, height: 520 },
      { material: '304', image: '/images/products-webp/350x450-solid.webp', width: 893, height: 520 },
      { material: '410', image: '/images/products-webp/350x450-solid.webp', width: 893, height: 520 },
    ],
    description: 'Solid drawn stainless steel plate, perfect for baking trays and food storage.',
  },

  // 400×600mm Standard
  {
    id: '400x600-perforated-1',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '400×600mm Perforated Plate A',
    dimensions: '400×600mm',
    type: 'Perforated',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/400x600-perforated-1.webp', width: 541, height: 265 },
      { material: '304', image: '/images/products-webp/400x600-perforated-1.webp', width: 541, height: 265 },
      { material: '410', image: '/images/products-webp/400x600-perforated-1.webp', width: 541, height: 265 },
    ],
    description: 'Large format perforated stainless steel plate. Customizable thickness, ideal for industrial steamers.',
  },
  {
    id: '400x600-perforated-2',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '400×600mm Perforated Plate B',
    dimensions: '400×600mm',
    type: 'Perforated',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/400x600-perforated-2.webp', width: 518, height: 245 },
      { material: '304', image: '/images/products-webp/400x600-perforated-2.webp', width: 518, height: 245 },
      { material: '410', image: '/images/products-webp/400x600-perforated-2.webp', width: 518, height: 245 },
    ],
    description: 'Large perforated plate variant. Different hole pattern configuration available.',
  },
  {
    id: '400x600-solid-1',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '400×600mm Solid Plate A',
    dimensions: '400×600mm',
    type: 'Solid',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/400x600-solid-1.webp', width: 536, height: 252 },
      { material: '304', image: '/images/products-webp/400x600-solid-1.webp', width: 536, height: 252 },
      { material: '410', image: '/images/products-webp/400x600-solid-1.webp', width: 536, height: 252 },
    ],
    description: 'Large solid drawn stainless steel plate for commercial kitchen equipment.',
  },
  {
    id: '400x600-solid-2',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '400×600mm Solid Plate B',
    dimensions: '400×600mm',
    type: 'Solid',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/400x600-solid-2.webp', width: 540, height: 260 },
      { material: '304', image: '/images/products-webp/400x600-solid-2.webp', width: 540, height: 260 },
      { material: '410', image: '/images/products-webp/400x600-solid-2.webp', width: 540, height: 260 },
    ],
    description: 'Solid plate variant. Heavy-duty construction for demanding commercial use.',
  },

  // 435×635mm
  {
    id: '435x635-perforated',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '435×635mm Perforated Plate',
    dimensions: '435×635mm',
    type: 'Perforated',
    materials: ['304'],
    images: [
      { material: '304', image: '/images/products-webp/435x635-perforated.webp', width: 611, height: 430 },
    ],
    description: 'Extra-large perforated plate in SS 304 stainless steel for commercial kitchen steamers.',
  },
  {
    id: '435x635-solid',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '435×635mm Solid Plate',
    dimensions: '435×635mm',
    type: 'Solid',
    materials: ['304'],
    images: [
      { material: '304', image: '/images/products-webp/435x635-solid.webp', width: 606, height: 425 },
    ],
    description: 'Extra-large solid plate in SS 304 stainless steel for large-capacity commercial steamers.',
  },

  // 500×500mm
  {
    id: '500x500-perforated',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '500×500mm Perforated Plate',
    dimensions: '500×500mm',
    type: 'Perforated',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/500x500-perforated.webp', width: 720, height: 733 },
      { material: '304', image: '/images/products-webp/500x500-perforated.webp', width: 720, height: 733 },
      { material: '410', image: '/images/products-webp/500x500-perforated.webp', width: 720, height: 733 },
    ],
    description: 'Square format perforated plate. Uniform hole distribution for even steam circulation.',
  },
  {
    id: '500x500-solid',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '500×500mm Solid Plate',
    dimensions: '500×500mm',
    type: 'Solid',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/500x500-solid.webp', width: 724, height: 737 },
      { material: '304', image: '/images/products-webp/500x500-solid.webp', width: 724, height: 737 },
      { material: '410', image: '/images/products-webp/500x500-solid.webp', width: 724, height: 737 },
    ],
    description: 'Square solid plate, versatile for baking, storage, and food preparation.',
  },

  // 500×700mm Drawn
  {
    id: '500x700-perforated-1',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '500×700mm Perforated Plate A',
    dimensions: '500×700mm',
    type: 'Perforated',
    materials: ['201', '304'],
    images: [
      { material: '201', image: '/images/products-webp/500x700-perforated-1.webp', width: 675, height: 448 },
      { material: '304', image: '/images/products-webp/500x700-perforated-1.webp', width: 675, height: 448 },
    ],
    description: 'Our largest perforated plate. Designed for high-volume commercial steamer cabinets.',
  },
  {
    id: '500x700-perforated-2',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '500×700mm Perforated Plate B',
    dimensions: '500×700mm',
    type: 'Perforated',
    materials: ['201', '304'],
    images: [
      { material: '201', image: '/images/products-webp/500x700-perforated-2.webp', width: 673, height: 492 },
      { material: '304', image: '/images/products-webp/500x700-perforated-2.webp', width: 673, height: 492 },
    ],
    description: 'Perforated plate variant. Optimized hole pattern for maximum steam flow.',
  },
  {
    id: '500x700-perforated-3',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '500×700mm Perforated Plate C',
    dimensions: '500×700mm',
    type: 'Perforated',
    materials: ['201', '304'],
    images: [
      { material: '201', image: '/images/products-webp/500x700-perforated-3.webp', width: 924, height: 435 },
      { material: '304', image: '/images/products-webp/500x700-perforated-3.webp', width: 924, height: 435 },
    ],
    description: 'Perforated plate variant. Heavy-duty, ideal for industrial food processing.',
  },
  {
    id: '500x700-solid-1',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '500×700mm Solid Plate A',
    dimensions: '500×700mm',
    type: 'Solid',
    materials: ['201', '304'],
    images: [
      { material: '201', image: '/images/products-webp/500x700-solid-1.webp', width: 675, height: 445 },
      { material: '304', image: '/images/products-webp/500x700-solid-1.webp', width: 675, height: 445 },
    ],
    description: 'XL solid plate for large commercial kitchen equipment and food storage systems.',
  },
  {
    id: '500x700-solid-2',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '500×700mm Solid Plate B',
    dimensions: '500×700mm',
    type: 'Solid',
    materials: ['201', '304'],
    images: [
      { material: '201', image: '/images/products-webp/500x700-solid-2.webp', width: 645, height: 459 },
      { material: '304', image: '/images/products-webp/500x700-solid-2.webp', width: 645, height: 459 },
    ],
    description: 'Solid plate variant. Engineered for maximum durability in commercial environments.',
  },
  {
    id: '500x700-solid-3',
    categoryName: 'Stainless Steel Drawn Plates',
    categoryId: 'drawn-plates',
    name: '500×700mm Solid Plate C',
    dimensions: '500×700mm',
    type: 'Solid',
    materials: ['201', '304'],
    images: [
      { material: '201', image: '/images/products-webp/500x700-solid-3.webp', width: 947, height: 441 },
      { material: '304', image: '/images/products-webp/500x700-solid-3.webp', width: 947, height: 441 },
    ],
    description: 'Solid plate variant. Premium deep-drawn construction for professional use.',
  },

  // ===== Non-stick Plates =====
  {
    id: 'nonstick-perforated',
    categoryName: 'Non-stick Plates',
    categoryId: 'non-stick',
    name: '400×600mm Non-stick Perforated Plate',
    dimensions: '400×600mm',
    type: 'Perforated',
    materials: ['201', '304'],
    images: [
      { material: '201', image: '/images/products-webp/nonstick-perforated.webp', width: 810, height: 534 },
      { material: '304', image: '/images/products-webp/nonstick-perforated.webp', width: 810, height: 534 },
    ],
    description: 'Non-stick coated perforated plate. Easy release surface, perfect for sticky foods and easy cleaning.',
  },
  {
    id: 'nonstick-solid',
    categoryName: 'Non-stick Plates',
    categoryId: 'non-stick',
    name: '400×600mm Non-stick Solid Plate',
    dimensions: '400×600mm',
    type: 'Solid',
    materials: ['201', '304'],
    images: [
      { material: '201', image: '/images/products-webp/nonstick-solid.webp', width: 801, height: 534 },
      { material: '304', image: '/images/products-webp/nonstick-solid.webp', width: 801, height: 534 },
    ],
    description: 'Non-stick coated solid plate. Premium non-stick surface for baking and roasting applications.',
  },

  // ===== Rice Cake Plates =====
  {
    id: 'ricecake-large-hole',
    categoryName: 'Rice Cake Plates',
    categoryId: 'rice-cake',
    name: '400×600mm Rice Cake Plate — Large Hole',
    dimensions: '400×600mm',
    type: 'Large Hole',
    materials: ['201', '304'],
    images: [
      { material: '201', image: '/images/products-webp/ricecake-large-hole.webp', width: 829, height: 553 },
      { material: '304', image: '/images/products-webp/ricecake-large-hole.webp', width: 829, height: 553 },
    ],
    description: 'Specialized plate for rice cake (tteok) steaming. Large hole pattern for optimal steam circulation.',
  },
  {
    id: 'ricecake-small-hole',
    categoryName: 'Rice Cake Plates',
    categoryId: 'rice-cake',
    name: '400×600mm Rice Cake Plate — Small Hole',
    dimensions: '400×600mm',
    type: 'Small Hole',
    materials: ['201', '304'],
    images: [
      { material: '201', image: '/images/products-webp/ricecake-small-hole.webp', width: 828, height: 552 },
      { material: '304', image: '/images/products-webp/ricecake-small-hole.webp', width: 828, height: 552 },
    ],
    description: 'Rice cake plate with fine hole pattern. Prevents small food particles from falling through.',
  },

  // ===== Special Shape Plates =====
  {
    id: 'special-shape-1',
    categoryName: 'Special Shape Plates',
    categoryId: 'special-shape',
    name: '400×600mm Special Shape Plate A',
    dimensions: '400×600mm',
    type: 'Special Shape',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/special-shape-1.webp', width: 951, height: 428 },
      { material: '304', image: '/images/products-webp/special-shape-1.webp', width: 951, height: 428 },
      { material: '410', image: '/images/products-webp/special-shape-1.webp', width: 951, height: 428 },
    ],
    description: 'Custom-shaped stainless steel plate. Made to order for specialized kitchen equipment.',
  },
  {
    id: 'special-shape-2',
    categoryName: 'Special Shape Plates',
    categoryId: 'special-shape',
    name: '400×600mm Special Shape Plate B',
    dimensions: '400×600mm',
    type: 'Special Shape',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/special-shape-2.webp', width: 1200, height: 789 },
      { material: '304', image: '/images/products-webp/special-shape-2.webp', width: 1200, height: 789 },
      { material: '410', image: '/images/products-webp/special-shape-2.webp', width: 1200, height: 789 },
    ],
    description: 'Custom-shaped plate variant. OEM/ODM available for your specific requirements.',
  },
  {
    id: 'special-shape-3',
    categoryName: 'Special Shape Plates',
    categoryId: 'special-shape',
    name: '400×600mm Special Shape Plate C',
    dimensions: '400×600mm',
    type: 'Special Shape',
    materials: ['201', '304', '410'],
    images: [
      { material: '201', image: '/images/products-webp/special-shape-3.webp', width: 638, height: 431 },
      { material: '304', image: '/images/products-webp/special-shape-3.webp', width: 638, height: 431 },
      { material: '410', image: '/images/products-webp/special-shape-3.webp', width: 638, height: 431 },
    ],
    description: 'Custom-shaped plate variant. Custom molds available for volume orders.',
  },

  // ===== Aluminum Baking Trays =====
  {
    id: 'aluminum-baking-1',
    categoryName: 'Aluminum Baking Trays',
    categoryId: 'aluminum',
    name: '400×600×30mm Aluminum Baking Tray',
    dimensions: '400×600mm',
    type: 'Aluminum',
    materials: ['Aluminum'],
    images: [
      { material: 'Aluminum', image: '/images/products-webp/aluminum-baking-1.webp', width: 1031, height: 385 },
    ],
    description: 'Lightweight aluminum baking tray. 30mm depth. Excellent heat conductivity for even baking.',
  },
  {
    id: 'aluminum-baking-2',
    categoryName: 'Aluminum Baking Trays',
    categoryId: 'aluminum',
    name: '400×600×45mm Aluminum Baking Tray',
    dimensions: '400×600mm',
    type: 'Aluminum',
    materials: ['Aluminum'],
    images: [
      { material: 'Aluminum', image: '/images/products-webp/aluminum-baking-2.webp', width: 998, height: 382 },
    ],
    description: 'Deep aluminum baking tray. 45mm depth. Perfect for roasting and high-volume baking.',
  },

  // ===== Welded Products =====
  {
    id: 'welded-500x700',
    categoryName: 'Welded Products',
    categoryId: 'welded',
    name: '500×700mm Welded Plate',
    dimensions: '500×700mm',
    type: 'Welded',
    materials: ['201'],
    images: [
      { material: '201', image: '/images/products-webp/welded-500x700.webp', width: 578, height: 406 },
    ],
    description: 'Heavy-duty welded stainless steel plate. Reinforced corners for maximum structural integrity.',
  },
];

export const productCategories: ProductCategory[] = [
  {
    id: 'drawn-plates',
    name: 'Stainless Steel Drawn Plates',
    slug: 'drawn-plates',
    description: 'Our core product line — precision deep-drawn stainless steel plates for commercial kitchen equipment. Available in multiple dimensions, perforated or solid, with SS 201, 304, and 410 material options.',
    products: products.filter(p => p.categoryId === 'drawn-plates'),
  },
  {
    id: 'non-stick',
    name: 'Non-stick Plates',
    slug: 'non-stick',
    description: 'Premium non-stick coated plates for easy food release and quick cleaning. Ideal for baking, roasting, and sticky food applications.',
    products: products.filter(p => p.categoryId === 'non-stick'),
  },
  {
    id: 'rice-cake',
    name: 'Rice Cake Plates',
    slug: 'rice-cake',
    description: 'Specialized plates designed for rice cake (tteok) and similar steamed delicacies. Available with large or small hole patterns.',
    products: products.filter(p => p.categoryId === 'rice-cake'),
  },
  {
    id: 'special-shape',
    name: 'Special Shape Plates',
    slug: 'special-shape',
    description: 'Custom-shaped stainless steel plates for specialized equipment. OEM/ODM manufacturing with your specifications.',
    products: products.filter(p => p.categoryId === 'special-shape'),
  },
  {
    id: 'aluminum',
    name: 'Aluminum Baking Trays',
    slug: 'aluminum',
    description: 'Lightweight aluminum baking trays with superior heat conductivity. Various depths available for different baking needs.',
    products: products.filter(p => p.categoryId === 'aluminum'),
  },
  {
    id: 'welded',
    name: 'Welded Products',
    slug: 'welded',
    description: 'Heavy-duty welded stainless steel products for applications requiring extra structural strength and durability.',
    products: products.filter(p => p.categoryId === 'welded'),
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter(p => p.categoryId === categoryId);
}
