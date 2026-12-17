import { MenuItem, Order, DeliveryTask, StudentUser } from '../types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-1',
    name: 'Premium Veg Maharaja Burger',
    category: 'Burgers',
    price: 129,
    rating: 4.8,
    reviewsCount: 120,
    description: 'Double patty with cheese, fresh veggies, and our secret IIT special sauce. Handcrafted for the ultimate craving.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isBestSeller: true,
    inStock: true,
    customizationOptions: [
      { id: 'c1', name: 'Extra Cheese', price: 20 },
      { id: 'c2', name: 'Add Fries', price: 40 },
      { id: 'c3', name: 'Add Coke', price: 35 },
      { id: 'c4', name: 'Spicy Peri-Peri Sprinkles', price: 15 }
    ]
  },
  {
    id: 'item-2',
    name: 'Spicy Paneer Burger',
    category: 'Burgers',
    price: 99,
    rating: 4.5,
    reviewsCount: 84,
    description: 'Crispy paneer patty with spicy mayo, sliced jalapenos and iceberg lettuce in a toasted sesame bun.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isBestSeller: false,
    inStock: true,
    customizationOptions: [
      { id: 'c1', name: 'Extra Cheese', price: 20 },
      { id: 'c2', name: 'Add Fries', price: 40 },
      { id: 'c3', name: 'Add Coke', price: 35 }
    ]
  },
  {
    id: 'item-3',
    name: 'Veg Burger',
    category: 'Burgers',
    price: 59,
    rating: 4.3,
    reviewsCount: 210,
    description: 'Crispy vegetable patty with fresh lettuce and creamy mayo.',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isBestSeller: false,
    inStock: true,
    customizationOptions: [
      { id: 'c1', name: 'Extra Cheese', price: 20 },
      { id: 'c2', name: 'Add Fries', price: 40 }
    ]
  },
  {
    id: 'item-4',
    name: 'Pepperoni Blast Pizza',
    category: 'Pizza',
    price: 149,
    rating: 4.8,
    reviewsCount: 165,
    description: 'Classic pepperoni with extra cheese, oregano crunch and smoky tomato basil sauce on stone-baked crust.',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isBestSeller: true,
    inStock: true,
    customizationOptions: [
      { id: 'c1', name: 'Extra Cheese', price: 30 },
      { id: 'c2', name: 'Cheese Burst Crust', price: 45 },
      { id: 'c3', name: 'Add Garlic Bread', price: 50 }
    ]
  },
  {
    id: 'item-5',
    name: 'Paneer Wrap',
    category: 'Combos',
    price: 119,
    rating: 4.6,
    reviewsCount: 92,
    description: 'Spiced paneer cubes with crunchy veggies in a soft tortilla with mint mayonnaise.',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isBestSeller: true,
    inStock: true,
    customizationOptions: [
      { id: 'c1', name: 'Extra Paneer', price: 30 },
      { id: 'c2', name: 'Add Cold Drink', price: 35 }
    ]
  },
  {
    id: 'item-6',
    name: 'Chocolate Shake',
    category: 'Coffee',
    price: 99,
    rating: 4.7,
    reviewsCount: 140,
    description: 'Thick and creamy chocolate shake topped with dark chocolate syrup and Oreo crumble.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isBestSeller: false,
    inStock: true,
    customizationOptions: [
      { id: 'c1', name: 'Extra Ice Cream Scoop', price: 25 },
      { id: 'c2', name: 'Add Choco Chips', price: 15 }
    ]
  },
  {
    id: 'item-7',
    name: 'Brownie',
    category: 'Desserts',
    price: 69,
    rating: 4.9,
    reviewsCount: 88,
    description: 'Warm, fudgy chocolate brownie with a rich texture, served with vanilla scoop.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isBestSeller: true,
    inStock: true,
    customizationOptions: [
      { id: 'c1', name: 'Hot Chocolate Fudge', price: 20 },
      { id: 'c2', name: 'Extra Vanilla Scoop', price: 25 }
    ]
  },
  {
    id: 'item-8',
    name: 'Cold Coffee w/ Ice Cream',
    category: 'Coffee',
    price: 80,
    rating: 4.8,
    reviewsCount: 310,
    description: 'Classic brewed roasted Arabica beans blended with chilled milk and a rich vanilla crown.',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isBestSeller: true,
    inStock: true,
    customizationOptions: [
      { id: 'c1', name: 'Extra Shot Espresso', price: 20 },
      { id: 'c2', name: 'Hazelnut Flavor', price: 25 }
    ]
  },
  {
    id: 'item-9',
    name: 'Masala Maggi',
    category: 'Maggi',
    price: 45,
    rating: 4.6,
    reviewsCount: 420,
    description: 'Hot 2-minute special IIT late night Maggi with chopped onions, green chilies & butter.',
    image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isBestSeller: true,
    inStock: true,
    customizationOptions: [
      { id: 'c1', name: 'Cheese Burst', price: 20 },
      { id: 'c2', name: 'Fried Egg', price: 15 },
      { id: 'c3', name: 'Extra Butter', price: 10 }
    ]
  },
  {
    id: 'item-10',
    name: 'Steamed Veg Momos',
    category: 'Momos',
    price: 70,
    rating: 4.5,
    reviewsCount: 190,
    description: '6 pcs juicy steamed dumplings stuffed with spiced vegetables served with fiery schezwan dip.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isBestSeller: false,
    inStock: true,
    customizationOptions: [
      { id: 'c1', name: 'Fried Style', price: 15 },
      { id: 'c2', name: 'Extra Schezwan Sauce', price: 10 }
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1042',
    displayId: '#TC-2099',
    customerName: 'Demo Customer 01',
    customerPhone: 'Not available',
    customerRoll: 'DEMO-0002',
    customerHostel: 'Hostel Kapila',
    customerRoom: 'Room 002',
    orderType: 'delivery',
    items: [
      { name: 'Crispy Chicken Burger', quantity: 2, price: 300, notes: 'Extra mayo' },
      { name: 'Cold Coffee', quantity: 1, price: 80 }
    ],
    itemTotal: 450,
    deliveryFee: 10,
    tax: 22,
    grandTotal: 482,
    status: 'new',
    placedAt: '2m ago',
    estimatedMinutes: 18,
    courierName: 'Demo Courier 01',
    courierPhone: 'Not available',
    courierRating: 4.8
  },
  {
    id: 'ord-1043',
    displayId: '#TC-2098',
    customerName: 'Demo Customer 02',
    customerPhone: 'Not available',
    customerRoll: 'DEMO-0003',
    customerHostel: 'Hostel Kanad',
    customerRoom: 'Room 003',
    orderType: 'delivery',
    items: [
      { name: 'Paneer Tikka Wrap', quantity: 1, price: 119 },
      { name: 'French Fries (L)', quantity: 1, price: 70 }
    ],
    itemTotal: 280,
    deliveryFee: 10,
    tax: 14,
    grandTotal: 304,
    status: 'preparing',
    placedAt: '8m ago',
    estimatedMinutes: 12,
    courierName: 'Demo Courier 02',
    courierPhone: 'Not available',
    courierRating: 4.8
  },
  {
    id: 'ord-1044',
    displayId: '#TC-2097',
    customerName: 'Demo Customer 03',
    customerPhone: 'Not available',
    customerRoll: 'DEMO-0004',
    customerHostel: 'Academic Block C',
    customerRoom: 'Lab 3',
    orderType: 'delivery',
    items: [
      { name: 'Masala Dosa', quantity: 3, price: 360, notes: 'Extra sambhar' }
    ],
    itemTotal: 360,
    deliveryFee: 10,
    tax: 18,
    grandTotal: 388,
    status: 'preparing',
    placedAt: '14m ago',
    estimatedMinutes: 6,
    courierName: 'Demo Courier 01',
    courierPhone: 'Not available',
    courierRating: 4.8
  },
  {
    id: 'ord-1045',
    displayId: '#TC-2096',
    customerName: 'Demo Customer 04',
    customerPhone: 'Not available',
    customerRoll: 'DEMO-0005',
    customerHostel: 'Hostel Kapila',
    customerRoom: 'Room 004',
    orderType: 'pickup',
    items: [
      { name: 'Veg Thali', quantity: 1, price: 120 }
    ],
    itemTotal: 120,
    deliveryFee: 0,
    tax: 6,
    grandTotal: 126,
    status: 'ready',
    placedAt: '22m ago',
    estimatedMinutes: 0
  },
  {
    id: 'ord-active-live',
    displayId: '#ORD-4921',
    customerName: 'Demo Student',
    customerPhone: 'Not available',
    customerRoll: 'DEMO-0001',
    customerHostel: 'Sample Hostel',
    customerRoom: 'Room 001',
    orderType: 'delivery',
    items: [
      { name: 'Veg Maharaja Burger', quantity: 1, price: 129 },
      { name: 'Cold Coffee', quantity: 1, price: 80 }
    ],
    itemTotal: 189,
    deliveryFee: 10,
    tax: 9,
    grandTotal: 208,
    status: 'preparing',
    placedAt: 'Just Now',
    estimatedMinutes: 12,
    courierName: 'Demo Courier 01',
    courierPhone: 'Not available',
    courierRating: 4.8
  },
  {
    id: 'ord-delivered-prev',
    displayId: '#ORD-4810',
    customerName: 'Demo Student',
    customerPhone: 'Not available',
    customerRoll: 'DEMO-0001',
    customerHostel: 'Sample Hostel',
    customerRoom: 'Room 001',
    orderType: 'delivery',
    items: [
      { name: 'Paneer Tikka Combo', quantity: 1, price: 245 }
    ],
    itemTotal: 245,
    deliveryFee: 10,
    tax: 12,
    grandTotal: 267,
    status: 'cancelled',
    placedAt: '22 Oct, 01:15 PM',
    estimatedMinutes: 0
  },
  {
    id: 'ord-past-samosa',
    displayId: '#ORD-5012',
    customerName: 'Demo Student',
    customerPhone: 'Not available',
    customerRoll: 'DEMO-0001',
    customerHostel: 'Sample Hostel',
    customerRoom: 'Room 001',
    orderType: 'delivery',
    items: [
      { name: 'Samosa & Chai Combo', quantity: 2, price: 120 }
    ],
    itemTotal: 120,
    deliveryFee: 10,
    tax: 6,
    grandTotal: 136,
    status: 'preparing',
    placedAt: 'Just Now',
    estimatedMinutes: 10,
    courierName: 'Demo Courier 02',
    courierPhone: 'Not available',
    courierRating: 4.8
  }
];

export const INITIAL_DELIVERY_TASKS: DeliveryTask[] = [
  {
    id: 'task-1',
    orderCode: '#TC-2099',
    payout: 15,
    pickupLocation: 'Tech Cafe',
    dropOffLocation: 'Hostel Kanad, Room 302',
    customerName: 'Demo Customer 01',
    customerPhone: 'Not available',
    itemsSummary: '2x Crispy Chicken Burger, 1x Cold Coffee',
    status: 'available',
    estimatedDistance: '0.6 km'
  },
  {
    id: 'task-2',
    orderCode: '#NC-2104',
    payout: 20,
    pickupLocation: 'Nescafe',
    dropOffLocation: 'Academic Block C, Lab 2',
    customerName: 'Demo Customer 05',
    customerPhone: 'Not available',
    itemsSummary: '1x Hazelnut Cappuccino, 2x Choco Muffin',
    status: 'available',
    estimatedDistance: '1.2 km'
  },
  {
    id: 'task-3',
    orderCode: '#MC-2110',
    payout: 12,
    pickupLocation: 'Maggi Hotspot',
    dropOffLocation: 'Hostel Charaka, Room 105',
    customerName: 'Demo Customer 06',
    customerPhone: 'Not available',
    itemsSummary: '2x Cheese Butter Maggi',
    status: 'available',
    estimatedDistance: '0.4 km'
  },
  {
    id: 'task-active',
    orderCode: '#84920',
    payout: 18,
    pickupLocation: 'Tech Cafe',
    dropOffLocation: 'Hostel Kapila, Block B, Floor 2, Room 002',
    customerName: 'Demo Customer 01',
    customerPhone: 'Not available',
    itemsSummary: '2x Veg Burger, 1x Cold Coffee',
    status: 'picked_up',
    estimatedDistance: '0.8 km'
  }
];

export const CURRENT_STUDENT_USER: StudentUser = {
  name: 'Demo Student',
  email: 'demo@example.com',
  rollNumber: 'DEMO-0001',
  hostel: 'Sample Hostel',
  roomNumber: '204',
  isVerified: true,
  phone: 'Not available'
};
