// Mock data for SunFlower e-commerce website

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  slug: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  product: Product;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  street: string;
  ward: string;
  district: string;
  city: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'pending' | 'delivering' | 'completed' | 'cancelled';
  items: {
    product: Product;
    quantity: number;
    price: number;
  }[];
  address: Address;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender?: 'male' | 'female' | 'other';
  dateOfBirth?: string;
  avatar?: string;
}

export const categories: Category[] = [
  {
    id: 'cat1',
    name: 'Birthday',
    slug: 'birthday',
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400&h=300&fit=crop'
  },
  {
    id: 'cat2',
    name: 'Anniversary',
    slug: 'anniversary',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=300&fit=crop'
  },
  {
    id: 'cat3',
    name: 'Grand Opening',
    slug: 'grand-opening',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=300&fit=crop'
  },
  {
    id: 'cat4',
    name: 'Wedding',
    slug: 'wedding',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=300&fit=crop'
  },
  {
    id: 'cat5',
    name: 'Congratulations',
    slug: 'congratulations',
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=400&h=300&fit=crop'
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Sunflower Bouquet Deluxe',
    price: 450000,
    category: 'birthday',
    image: 'https://images.unsplash.com/photo-1597848212624-e530bb7b6620?w=400&h=400&fit=crop',
    description: 'A stunning bouquet of fresh sunflowers arranged with seasonal greenery. Perfect for birthdays and celebrations. Contains 12 premium sunflowers.'
  },
  {
    id: '2',
    name: 'Rose Garden Collection',
    price: 650000,
    category: 'anniversary',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
    description: 'Elegant arrangement featuring premium red roses with baby\'s breath. Ideal for anniversaries and romantic occasions. 24 long-stem roses.'
  },
  {
    id: '3',
    name: 'Spring Blossom Mix',
    price: 380000,
    category: 'birthday',
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400&h=400&fit=crop',
    description: 'Colorful mix of tulips, daisies, and carnations. Brings joy and freshness to any space. Perfect for brightening someone\'s day.'
  },
  {
    id: '4',
    name: 'Luxury Orchid Vase',
    price: 890000,
    category: 'grand-opening',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=400&fit=crop',
    description: 'Premium orchid arrangement in an elegant ceramic vase. Perfect for grand openings and corporate gifts. Lasts up to 3 weeks.'
  },
  {
    id: '5',
    name: 'Tropical Paradise',
    price: 520000,
    category: 'congratulations',
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=400&h=400&fit=crop',
    description: 'Exotic tropical flowers including birds of paradise and anthuriums. Makes a bold statement. Perfect for celebrations.'
  },
  {
    id: '6',
    name: 'Pure White Elegance',
    price: 720000,
    category: 'wedding',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=400&fit=crop',
    description: 'Sophisticated white flower arrangement with lilies, roses, and hydrangeas. Timeless elegance for weddings and special events.'
  },
  {
    id: '7',
    name: 'Cheerful Daisy Bunch',
    price: 320000,
    category: 'birthday',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=400&h=400&fit=crop',
    description: 'Bright and cheerful gerbera daisies in vibrant colors. Guaranteed to make anyone smile. Great for any occasion.'
  },
  {
    id: '8',
    name: 'Lavender Dreams',
    price: 480000,
    category: 'anniversary',
    image: 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=400&h=400&fit=crop',
    description: 'Calming lavender roses and purple stock flowers. Creates a soothing atmosphere. Perfect for expressing gentle love.'
  }
];

export const mockUserProfile: UserProfile = {
  id: 'user1',
  name: 'Nguyễn Văn An',
  email: 'nguyenvanan@example.com',
  phone: '0912345678',
  gender: 'male',
  dateOfBirth: '1990-05-15',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop'
};

export const mockAddresses: Address[] = [
  {
    id: 'addr1',
    name: 'Nguyễn Văn An',
    phone: '0912345678',
    street: '123 Nguyễn Huệ',
    ward: 'Phường Bến Nghé',
    district: 'Quận 1',
    city: 'TP. Hồ Chí Minh',
    isDefault: true
  },
  {
    id: 'addr2',
    name: 'Nguyễn Văn An',
    phone: '0912345678',
    street: '456 Lê Lợi',
    ward: 'Phường Bến Thành',
    district: 'Quận 1',
    city: 'TP. Hồ Chí Minh',
    isDefault: false
  }
];

export const mockOrders: Order[] = [
  {
    id: 'ORD001',
    date: '2026-04-10',
    total: 1100000,
    status: 'completed',
    items: [
      {
        product: products[0],
        quantity: 1,
        price: 450000
      },
      {
        product: products[1],
        quantity: 1,
        price: 650000
      }
    ],
    address: mockAddresses[0]
  },
  {
    id: 'ORD002',
    date: '2026-04-15',
    total: 380000,
    status: 'delivering',
    items: [
      {
        product: products[2],
        quantity: 1,
        price: 380000
      }
    ],
    address: mockAddresses[0]
  },
  {
    id: 'ORD003',
    date: '2026-04-16',
    total: 640000,
    status: 'pending',
    items: [
      {
        product: products[6],
        quantity: 2,
        price: 320000
      }
    ],
    address: mockAddresses[1]
  }
];
