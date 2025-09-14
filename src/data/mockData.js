export const wardrobeItems = [
  // Tops
  {
    id: 1,
    name: 'Knot Detail Knit Top',
    category: 'Crop',
    type: 'Top',
    style: 'Casual',
    color: 'Black',
    mood: 'Edgy',
    image: '#1a1a1a',
    saved: true
  },
  {
    id: 2,
    name: 'Motif Printed Blouse',
    category: 'Crop',
    type: 'Top',
    style: 'Casual',
    color: 'Blue',
    mood: 'Playful',
    image: '#4a90e2',
    saved: true
  },
  {
    id: 3,
    name: 'Cotton Poplin Shirt',
    category: 'Striped',
    type: 'Top',
    style: 'Classic',
    color: 'Blue',
    mood: 'Professional',
    image: '#e8f4fd',
    saved: true
  },
  {
    id: 4,
    name: 'Sage Green Top',
    category: 'Casual',
    type: 'Top',
    style: 'Minimalist',
    color: 'Green',
    mood: 'Relaxed',
    image: '#c5d3c8',
    saved: false
  },
  {
    id: 5,
    name: 'Burgundy T-Shirt',
    category: 'Basic',
    type: 'Top',
    style: 'Casual',
    color: 'Red',
    mood: 'Comfortable',
    image: '#722f37',
    saved: false
  },

  // Bottoms
  {
    id: 6,
    name: 'Blue Denim Shorts',
    category: 'Denim',
    type: 'Bottom',
    style: 'Casual',
    color: 'Blue',
    mood: 'Relaxed',
    image: '#4682b4',
    saved: true
  },
  {
    id: 7,
    name: 'Seamless Trousers',
    category: 'Wide Leg',
    type: 'Bottom',
    style: 'Formal',
    color: 'Brown',
    mood: 'Professional',
    image: '#8b4513',
    saved: true
  },
  {
    id: 8,
    name: 'Black Flared Pants',
    category: 'Flared',
    type: 'Bottom',
    style: 'Retro',
    color: 'Black',
    mood: 'Edgy',
    image: '#1a1a1a',
    saved: false
  },
  {
    id: 9,
    name: 'Cream Wide Pants',
    category: 'Wide Leg',
    type: 'Bottom',
    style: 'Minimalist',
    color: 'Cream',
    mood: 'Elegant',
    image: '#f5f5dc',
    saved: false
  },
  {
    id: 10,
    name: 'Brown Midi Skirt',
    category: 'Midi',
    type: 'Bottom',
    style: 'Casual',
    color: 'Brown',
    mood: 'Comfortable',
    image: '#8b4513',
    saved: false
  },

  // Dresses
  {
    id: 11,
    name: 'One Shoulder Green Dress',
    category: 'Midi',
    type: 'Dress',
    style: 'Evening',
    color: 'Green',
    mood: 'Elegant',
    image: '#9acd32',
    saved: false
  },

  // Accessories
  {
    id: 12,
    name: 'Dangle Earrings',
    category: 'Golden',
    type: 'Accessory',
    style: 'Statement',
    color: 'Gold',
    mood: 'Glamorous',
    image: '#ffd700',
    saved: true
  },
  {
    id: 13,
    name: 'Brown Leather Bag',
    category: 'Tote',
    type: 'Bag',
    style: 'Classic',
    color: 'Brown',
    mood: 'Professional',
    image: '#8b4513',
    saved: true
  },
  {
    id: 14,
    name: 'Saddle Bag',
    category: 'Crossbody',
    type: 'Bag',
    style: 'Trendy',
    color: 'Tan',
    mood: 'Casual',
    image: '#deb887',
    saved: false
  },
  {
    id: 15,
    name: 'Strappy Sandals',
    category: 'Heels',
    type: 'Shoes',
    style: 'Elegant',
    color: 'Tan',
    mood: 'Sophisticated',
    image: '#deb887',
    saved: false
  }
];

export const outfitCollections = [
  {
    id: 1,
    title: 'Office Chic',
    tags: ['Professional', 'Comfortable'],
    items: [
      { type: 'top', image: '#e8f4fd', name: 'Striped Shirt' },
      { type: 'bottom', image: '#8b4513', name: 'Brown Trousers' },
      { type: 'shoes', image: '#deb887', name: 'Nude Heels' }
    ]
  },
  {
    id: 2,
    title: 'Weekend Casual',
    tags: ['Relaxed', 'Comfortable'],
    items: [
      { type: 'top', image: '#1a1a1a', name: 'Black Crop Top' },
      { type: 'bottom', image: '#4682b4', name: 'Denim Shorts' },
      { type: 'accessory', image: '#8b4513', name: 'Brown Bag' }
    ]
  },
  {
    id: 3,
    title: 'Date Night',
    tags: ['Elegant', 'Sophisticated'],
    items: [
      { type: 'dress', image: '#9acd32', name: 'Green Dress' },
      { type: 'shoes', image: '#deb887', name: 'Strappy Sandals' },
      { type: 'accessory', image: '#ffd700', name: 'Gold Earrings' }
    ]
  }
];

export const filterOptions = {
  type: ['Top', 'Bottom', 'Dress', 'Shoes', 'Bag', 'Accessory'],
  style: ['Casual', 'Formal', 'Classic', 'Trendy', 'Minimalist', 'Evening', 'Retro'],
  mood: ['Professional', 'Relaxed', 'Comfortable', 'Edgy', 'Elegant', 'Playful', 'Sophisticated', 'Glamorous'],
  color: ['Black', 'Blue', 'Brown', 'Green', 'Red', 'Cream', 'Tan', 'Gold']
};