export type SalonGender = 'Unisex' | 'Male' | 'Female';
export type SubscriptionPlan = 'premium' | 'basic';
export type SubscriptionStatus = 'active' | 'inactive' | 'expired';

export type SalonService = {
  category: string;
  createdAt: number;
  deletedAt?: number;
  description: string;
  duration: string;
  image: string;
  isActive: boolean;
  name: string;
  price: string;
  serviceId: string;
  updatedAt?: number;
};

export type SalonSubscription = {
  amount: number;
  expiresAt: number;
  paymentId?: string;
  plan: SubscriptionPlan;
  purchasedAt?: number;
  status: SubscriptionStatus;
  updatedAt?: number;
};

export type Salon = {
  address: string;
  branch: string;
  createdAt: number;
  description: string;
  empId?: string;
  gender: SalonGender;
  gstNumber?: string;
  id: string;
  image: string;
  masterAssignedAt?: number;
  masterAssignedBy?: string;
  masterEmployeeId?: string;
  name: string;
  ownerId: string;
  phone: string;
  pincode: string;
  rating: number;
  services: Record<string, SalonService>;
  subscription: SalonSubscription;
  updatedAt?: number;
};

export const DUMMY_SALONS_BY_ID: Record<string, Salon> = {
  '-OiTYkZ2JAuUYcQiN-kZ': {
    id: '-OiTYkZ2JAuUYcQiN-kZ',
    name: 'Luxury Salon',
    address: 'Andheri West, Mumbai',
    branch: 'Andheri West',
    description: 'Premium unisex salon',
    gender: 'Unisex',
    image:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1400&auto=format&fit=crop',
    phone: '9876543210',
    pincode: '400058',
    rating: 4.7,
    ownerId: 'nC07E8avsjQ42BoETI6HDI64sd2',
    createdAt: 17678971730937,
    gstNumber: '27ABCDE1234F1Z5',
    empId: '-Oiw_ibpsP4w8KQtjO1w',
    masterEmployeeId: '-OiTtCTiWIDMrlxCGbqA',
    masterAssignedAt: 1767899561056,
    masterAssignedBy: 'sYUB5stTVQbDa2lMMjjZFIZEBx2',
    services: {
      '-OiU58cUDMi3g1SVyjcb': {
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
      '-OiU5KDcne93IQApO_F': {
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
      '-OiU9SkinGlow001': {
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
      '-OiU9HairColor001': {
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
    },
    subscription: {
      amount: 2999,
      expiresAt: 1799427730937,
      paymentId: 'pay_razor_123456',
      plan: 'premium',
      purchasedAt: 17678971730937,
      status: 'active',
      updatedAt: 1767938873415,
    },
  },
  '-OiTYkZ2JAuUYcQiN-BW': {
    id: '-OiTYkZ2JAuUYcQiN-BW',
    name: 'Luxe Salon & Spa',
    address: 'Bandra West, Mumbai',
    branch: 'Bandra West',
    description: 'Premium styling, color and skin rituals in Bandra.',
    gender: 'Unisex',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1400&auto=format&fit=crop',
    phone: '9812345670',
    pincode: '400050',
    rating: 4.8,
    ownerId: 'nC07E8avsjQ42BoETI6HDI64sd2',
    createdAt: 17678971730990,
    services: {
      '-OiU9HairCutBW01': {
        serviceId: '-OiU9HairCutBW01',
        name: 'Signature Hair Cut',
        category: 'Hair',
        price: '499',
        duration: '45',
        description: 'Signature cut with wash and finish',
        isActive: true,
        image:
          'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
        createdAt: 1767900746766,
      },
      '-OiU9BeardBW01': {
        serviceId: '-OiU9BeardBW01',
        name: 'Beard Trim',
        category: 'Hair',
        price: '199',
        duration: '20',
        description: 'Precision trim and line-up',
        isActive: true,
        image:
          'https://images.unsplash.com/photo-1520975958225-d08d0b6d4a17?q=80&w=1200&auto=format&fit=crop',
        createdAt: 1767900756766,
      },
      '-OiU9FacialBW01': {
        serviceId: '-OiU9FacialBW01',
        name: 'Detan Facial',
        category: 'Skin',
        price: '999',
        duration: '40',
        description: 'Detan + calming mask for refreshed skin',
        isActive: true,
        image:
          'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop',
        createdAt: 1767900766766,
      },
    },
    subscription: {
      amount: 1999,
      expiresAt: 1799427730000,
      paymentId: 'pay_razor_654321',
      plan: 'premium',
      purchasedAt: 17678971730990,
      status: 'active',
      updatedAt: 1767938873415,
    },
  },
  '-OiTYkZ2JAuUYcQiN-PN': {
    id: '-OiTYkZ2JAuUYcQiN-PN',
    name: 'Pearl Studio',
    address: 'Koregaon Park, Pune',
    branch: 'Koregaon Park',
    description: 'A calm, premium studio focused on cuts and skin care.',
    gender: 'Unisex',
    image:
      'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1400&auto=format&fit=crop',
    phone: '9898989898',
    pincode: '411001',
    rating: 4.6,
    ownerId: 'nC07E8avsjQ42BoETI6HDI64sd2',
    createdAt: 17678971740937,
    services: {
      '-OiU9HairCutPN01': {
        serviceId: '-OiU9HairCutPN01',
        name: 'Hair Cut',
        category: 'Hair',
        price: '399',
        duration: '35',
        description: 'Cut + consultation + finish',
        isActive: true,
        image:
          'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1200&auto=format&fit=crop',
        createdAt: 1767901746766,
      },
      '-OiU9CleanupPN01': {
        serviceId: '-OiU9CleanupPN01',
        name: 'Face Cleanup',
        category: 'Skin',
        price: '799',
        duration: '35',
        description: 'Deep cleansing + mask',
        isActive: true,
        image:
          'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=1200&auto=format&fit=crop',
        createdAt: 1767902746766,
      },
    },
    subscription: {
      amount: 1499,
      expiresAt: 1799427000000,
      paymentId: 'pay_razor_777777',
      plan: 'basic',  
      purchasedAt: 17678971740937,
      status: 'active',
      updatedAt: 1767938873415,
    },
  },
};

export const DUMMY_SALONS: Salon[] = Object.values(DUMMY_SALONS_BY_ID);

export function getSalonById(id: string): Salon | null {
  return DUMMY_SALONS_BY_ID[id] ?? null;
}

export type SpaService = {
  category: string;
  createdAt: number;
  deletedAt?: number;
  description: string;
  duration: string;
  image: string;
  isActive: boolean;
  name: string;
  price: string;
  serviceId: string;
  updatedAt?: number;
};

export type Spa = {
  address: string;
  branch: string;
  createdAt: number;
  description: string;
  id: string;
  image: string;
  name: string;
  phone: string;
  pincode: string;
  rating: number;
  services: Record<string, SpaService>;
  updatedAt?: number;
};

export const DUMMY_SPAS_BY_ID: Record<string, Spa> = {
  'spa-mum-001': {
    id: 'spa-mum-001',
    name: 'Tattva Wellness',
    address: 'Juhu, Mumbai',
    branch: 'Juhu',
    description: 'Signature therapies, massage rituals, and wellness treatments.',
    image:
      'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=1400&auto=format&fit=crop',
    phone: '9898001122',
    pincode: '400049',
    rating: 4.8,
    createdAt: 17678971750937,
    services: {
      'spa-svc-001': {
        serviceId: 'spa-svc-001',
        name: 'Swedish Massage',
        category: 'Massage',
        price: '1799',
        duration: '60',
        description: 'Relaxing full-body massage for deep stress relief.',
        isActive: true,
        image:
          'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop',
        createdAt: 17678971750938,
      },
      'spa-svc-002': {
        serviceId: 'spa-svc-002',
        name: 'Deep Tissue Massage',
        category: 'Massage',
        price: '2199',
        duration: '60',
        description: 'Targeted pressure to release knots and tension.',
        isActive: true,
        image:
          'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=1200&auto=format&fit=crop',
        createdAt: 17678971750939,
      },
      'spa-svc-003': {
        serviceId: 'spa-svc-003',
        name: 'Aromatherapy',
        category: 'Therapy',
        price: '1999',
        duration: '60',
        description: 'Essential oils with calming massage techniques.',
        isActive: true,
        image:
          'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop',
        createdAt: 17678971750940,
      },
    },
  },
  'spa-pun-001': {
    id: 'spa-pun-001',
    name: 'Serene Spa Studio',
    address: 'Kalyani Nagar, Pune',
    branch: 'Kalyani Nagar',
    description: 'Premium wellness studio with curated massage therapies.',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1400&auto=format&fit=crop',
    phone: '9800112233',
    pincode: '411006',
    rating: 4.7,
    createdAt: 17678971760937,
    services: {
      'spa-svc-101': {
        serviceId: 'spa-svc-101',
        name: 'Relaxation Massage',
        category: 'Massage',
        price: '1499',
        duration: '60',
        description: 'Gentle massage for relaxation and recovery.',
        isActive: true,
        image:
          'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop',
        createdAt: 17678971760938,
      },
      'spa-svc-102': {
        serviceId: 'spa-svc-102',
        name: 'Body Scrub',
        category: 'Body',
        price: '1299',
        duration: '45',
        description: 'Exfoliation and hydration for smooth, glowing skin.',
        isActive: true,
        image:
          'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop',
        createdAt: 17678971760939,
      },
    },
  },
};

export const DUMMY_SPAS: Spa[] = Object.values(DUMMY_SPAS_BY_ID);

export function getSpaById(id: string): Spa | null {
  return DUMMY_SPAS_BY_ID[id] ?? null;
}
