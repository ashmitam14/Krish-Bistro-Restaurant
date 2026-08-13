export const tastingMenu = {
  badge: 'LIMITED SEASON EXCLUSIVE',
  title: "Chef's Tasting",
  highlightedTitle: 'Grand Menu',
  description: 'An immersive seven-course journey through artisanal flavors, featuring foraged ingredients and rare vintages curated by Chef Krish.',
  image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200', // Premium plate look
  initialTimeLeft: 5 * 3600 // 5 hours in seconds for the countdown
};

export const weeklyHighlights = [
  {
    id: 'highlight-1',
    badge: 'FRI - SUN',
    title: 'Weekend Feast',
    description: 'A generous four-person shared experience featuring our signature slow-roasted herb chicken and bottomless sides.',
    price: '₹9,999',
    linkText: 'Reserve Table',
    linkUrl: '/visit',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'highlight-2',
    badge: 'BEST VALUE',
    title: 'Family Combo',
    description: "Tailored for families of four. Choice of two main entrées, two children's meals, and a signature dessert platter.",
    price: '₹7,199',
    linkText: 'Order Now',
    linkUrl: '/flavours',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'highlight-3',
    badge: 'GIFT',
    title: 'Birthday Special',
    description: "Celebrate with us and receive a complimentary Chef's Signature Cake and a celebratory toast for the table.",
    price: 'MEMBERS ONLY',
    linkText: 'Join Club',
    linkUrl: '/visit',
    image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=600'
  }
];
