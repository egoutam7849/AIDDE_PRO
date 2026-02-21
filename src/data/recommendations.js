// "Customers who bought this also buy" - product associations
export const productRecommendations = {
  P001: ['P006', 'P003', 'P008'], // Headphones -> Speaker, Watch, Lamp
  P002: ['P005', 'P007', 'P008'], // Coffee -> Skincare, Yoga, Lamp
  P003: ['P001', 'P006', 'P004'], // Watch -> Headphones, Speaker, Shoes
  P004: ['P007', 'P001', 'P005'], // Shoes -> Yoga, Headphones, Skincare
  P005: ['P002', 'P007', 'P001'], // Skincare -> Coffee, Yoga, Headphones
  P006: ['P001', 'P003', 'P008'], // Speaker -> Headphones, Watch, Lamp
  P007: ['P004', 'P005', 'P002'], // Yoga -> Shoes, Skincare, Coffee
  P008: ['P006', 'P001', 'P002'], // Lamp -> Speaker, Headphones, Coffee
};
