export type MockSalonService = {
  serviceId: string;
  name: string;
  category: string;
  price: string;
  duration: string;
  description: string;
  isActive: boolean;
  image: string;
  createdAt: number;
  updatedAt?: number;
  deletedAt?: number;
};

export type MockSalonSubscription = {
  plan: string;
  status: string;
  amount: number;
  expiresAt: number;
  paymentId?: string;
  purchasedAt?: number;
  updatedAt?: number;
};

export type MockSalon = {
  id: string;
  name: string;
  address: string;
  image: string;
  rating: number;
  services: MockSalonService[];
  subscription: MockSalonSubscription;
};

export const MOCK_SALON: MockSalon = {
  id: '-OiTYkZ2JAuUYcQiN-kZ',
  name: 'Luxury Salon',
  address: 'Andheri West, Mumbai',
  image:
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop',
  rating: 4.7,
  services: [
    {
      serviceId: '-OiU58cUDMi3g1SVyjcb',
      name: 'Hair Cut',
      category: 'Hair',
      price: '299',
      duration: '30',
      description: 'Premium haircut',
      isActive: true,
      image:
        'https://images.unsplash.com/photo-1521590832169-d721f460f915?q=80&w=1200&auto=format&fit=crop',
      createdAt: 1767900746766,
    },
    {
      serviceId: '-OiU9HairColor001',
      name: 'Global Hair Color',
      category: 'Hair',
      price: '2499',
      duration: '90',
      description: 'Full-length global color with consultation',
      isActive: true,
      image:
        'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1200&auto=format&fit=crop',
      createdAt: 1767900902222,
    },
    {
      serviceId: '-OiU9SkinGlow001',
      name: 'Glow Facial',
      category: 'Skin',
      price: '1299',
      duration: '45',
      description: 'Hydrating facial for an instant glow',
      isActive: true,
      image:
        'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1200&auto=format&fit=crop',
      createdAt: 1767900891111,
    },
    {
      serviceId: '-OiU5KDcne93IQApO_F',
      name: 'Cut',
      category: 'Hair',
      price: '5699',
      duration: '30',
      description: 'Premium haircut',
      isActive: false,
      image:
        'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1200&auto=format&fit=crop',
      createdAt: 1767900794262,
      deletedAt: 1767901235196,
      updatedAt: 1767900948679,
    },
  ],
  subscription: {
    plan: 'premium',
    status: 'active',
    amount: 2999,
    expiresAt: 1799427730937,
    paymentId: 'pay_razor_123456',
    purchasedAt: 17678971730937,
    updatedAt: 1767938873415,
  },
};

