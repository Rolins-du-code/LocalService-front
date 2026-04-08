export interface Listing {
  id: string;
  title: string;
  category: string;
  price: number;
  priceType: 'hour' | 'day' | 'month' | 'service';
  location: {
    address: string;
    city: string;
    coordinates: [number, number];
  };
  images: string[];
  description: string;
  owner: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    reviewCount: number;
  };
  features: string[];
  available: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface Booking {
  id: string;
  listingId: string;
  listingTitle: string;
  userId: string;
  userName: string;
  userAvatar: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

export const categories: Category[] = [
  { id: 'immobilier', name: 'Immobilier', icon: 'home', count: 245 },
  { id: 'decoration', name: 'Décoration', icon: 'palette', count: 189 },
  { id: 'traiteur', name: 'Traiteur', icon: 'utensils', count: 156 },
  { id: 'jardinage', name: 'Jardinage', icon: 'flower', count: 134 },
  { id: 'nettoyage', name: 'Nettoyage', icon: 'sparkles', count: 98 },
  { id: 'evenements', name: 'Événements', icon: 'calendar', count: 167 },
  { id: 'mobilier', name: 'Mobilier', icon: 'sofa', count: 201 },
  { id: 'equipement', name: 'Équipement', icon: 'wrench', count: 143 },
];

export const mockListings: Listing[] = [
  {
    id: '1',
    title: 'Villa Moderne avec Piscine',
    category: 'immobilier',
    price: 2500,
    priceType: 'month',
    location: {
      address: '123 Avenue des Champs',
      city: 'Nice',
      coordinates: [43.7102, 7.2620],
    },
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'],
    description: 'Magnifique villa moderne de 200m² avec piscine privée, jardin paysager et vue mer. Idéale pour famille ou colocation de luxe.',
    owner: {
      id: 'u1',
      name: 'Sophie Martin',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      rating: 4.8,
      reviewCount: 34,
    },
    features: ['4 chambres', 'Piscine', 'Jardin', 'Garage', 'Climatisation'],
    available: true,
  },
  {
    id: '2',
    title: 'Service Traiteur Premium',
    category: 'traiteur',
    price: 45,
    priceType: 'service',
    location: {
      address: '45 Rue de la Gastronomie',
      city: 'Paris',
      coordinates: [48.8566, 2.3522],
    },
    images: ['https://images.unsplash.com/photo-1555244162-803834f70033?w=800'],
    description: 'Service traiteur professionnel pour tous vos événements. Menu personnalisé, cuisine française et internationale.',
    owner: {
      id: 'u2',
      name: 'Jean Dupont',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      rating: 4.9,
      reviewCount: 87,
    },
    features: ['Menu personnalisé', 'Service inclus', 'Bio disponible', 'Végétarien'],
    available: true,
  },
  {
    id: '3',
    title: 'Équipement de Décoration Événementiel',
    category: 'decoration',
    price: 150,
    priceType: 'day',
    location: {
      address: '78 Boulevard du Design',
      city: 'Lyon',
      coordinates: [45.7640, 4.8357],
    },
    images: ['https://images.unsplash.com/photo-1519167758481-83f29da8c3f8?w=800'],
    description: 'Location de décoration complète pour mariages, anniversaires et événements professionnels. Large choix de thèmes.',
    owner: {
      id: 'u3',
      name: 'Marie Laurent',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      rating: 4.7,
      reviewCount: 52,
    },
    features: ['Thèmes variés', 'Livraison', 'Installation', 'Démontage'],
    available: true,
  },
  {
    id: '4',
    title: 'Service Jardinage Professionnel',
    category: 'jardinage',
    price: 35,
    priceType: 'hour',
    location: {
      address: '12 Rue Verte',
      city: 'Marseille',
      coordinates: [43.2965, 5.3698],
    },
    images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800'],
    description: 'Entretien de jardin, taille, plantation et aménagement paysager. Équipe expérimentée et matériel professionnel.',
    owner: {
      id: 'u4',
      name: 'Pierre Dubois',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      rating: 4.6,
      reviewCount: 41,
    },
    features: ['Taille', 'Plantation', 'Tonte', 'Aménagement'],
    available: true,
  },
  {
    id: '5',
    title: 'Appartement Centre Ville',
    category: 'immobilier',
    price: 1200,
    priceType: 'month',
    location: {
      address: '56 Place de la République',
      city: 'Toulouse',
      coordinates: [43.6047, 1.4442],
    },
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
    description: 'Appartement T3 lumineux en plein centre-ville, proche de toutes commodités. Rénové récemment.',
    owner: {
      id: 'u5',
      name: 'Claire Rousseau',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      rating: 4.5,
      reviewCount: 28,
    },
    features: ['3 pièces', 'Balcon', 'Ascenseur', 'Cave'],
    available: true,
  },
  {
    id: '6',
    title: 'Mobilier de Jardin Complet',
    category: 'mobilier',
    price: 80,
    priceType: 'day',
    location: {
      address: '34 Avenue du Mobilier',
      city: 'Bordeaux',
      coordinates: [44.8378, -0.5792],
    },
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'],
    description: 'Salon de jardin complet avec table, chaises, parasol. Parfait pour vos réceptions en extérieur.',
    owner: {
      id: 'u6',
      name: 'Thomas Bernard',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      rating: 4.4,
      reviewCount: 19,
    },
    features: ['Table 8 personnes', 'Parasol', 'Coussins inclus', 'État neuf'],
    available: true,
  },
];

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    listingId: '1',
    listingTitle: 'Villa Moderne avec Piscine',
    userId: 'me',
    userName: 'Alexandre Moreau',
    userAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100',
    startDate: '2026-04-05',
    endDate: '2026-04-15',
    totalPrice: 25000,
    status: 'confirmed',
  },
  {
    id: 'b2',
    listingId: '2',
    listingTitle: 'Service Traiteur Premium',
    userId: 'me',
    userName: 'Alexandre Moreau',
    userAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100',
    startDate: '2026-03-20',
    endDate: '2026-03-20',
    totalPrice: 450,
    status: 'pending',
  },
  {
    id: 'b3',
    listingId: '3',
    listingTitle: 'Équipement de Décoration Événementiel',
    userId: 'me',
    userName: 'Alexandre Moreau',
    userAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100',
    startDate: '2026-04-10',
    endDate: '2026-04-10',
    totalPrice: 150,
    status: 'completed',
  },
];

export const currentUser = {
  id: 'me',
  name: 'Alexandre Moreau',
  email: 'alexandre.moreau@example.com',
  avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100',
  phone: '+237 6 12 34 56 78',
  memberSince: new Date(2024, 5, 15),
};

// Chat & Messages
export interface Conversation {
  unread: number;
  id: string;
  participant: {
    id: string;
    name: string;
    avatar: string;
    isOnline: boolean;
  };
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
}

export interface Message {
  text: React.ReactNode;
  id: string;
  senderId: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

export const mockConversations: Conversation[] = [
  {
    id: 'conv1',
    unread: 12,
    participant: {
      id: 'u1',
      name: 'Sophie Martin',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      isOnline: true,
    },
    lastMessage: 'Merci pour votre réservation !',
    lastMessageTime: new Date(2026, 2, 22, 14, 30),
    unreadCount: 2,
  },
  {
    id: 'conv2',
    unread: 10,
    participant: {
      id: 'u2',
      name: 'Jean Dupont',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      isOnline: false,
    },
    lastMessage: 'Le menu est confirmé pour samedi',
    lastMessageTime: new Date(2026, 2, 21, 16, 45),
    unreadCount: 0,
  },
  {
    id: 'conv3',
    unread: 10,
    participant: {
      id: 'u3',
      name: 'Marie Laurent',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      isOnline: true,
    },
    lastMessage: 'La décoration sera livrée à 10h',
    lastMessageTime: new Date(2026, 2, 20, 11, 20),
    unreadCount: 1,
  },
  {
    id: 'conv4',
    unread: 10,
    participant: {
      id: 'u4',
      name: 'Pierre Dubois',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      isOnline: false,
    },
    lastMessage: 'D\'accord pour mardi prochain',
    lastMessageTime: new Date(2026, 2, 19, 9, 15),
    unreadCount: 0,
  },
];

export const mockMessages: Record<string, Message[]> = {
  conv1: [
    {
      text: "bonjour",
      id: 'm1',
      senderId: 'me',
      content: 'Bonjour, je suis intéressé par votre villa.',
      timestamp: new Date(2026, 2, 22, 10, 0),
      read: true,
    },
    {
      id: 'm2',
      text: "bomjoiur",
      senderId: 'u1',
      content: 'Bonjour ! Je serais ravie de vous la faire visiter. Quand êtes-vous disponible ?',
      timestamp: new Date(2026, 2, 22, 10, 15),
      read: true,
    },
    {
      id: 'm3',
      text: "bonjour",
      senderId: 'me',
      content: 'Je suis disponible ce week-end si possible.',
      timestamp: new Date(2026, 2, 22, 10, 30),
      read: true,
    },
    {
      id: 'm4',
      text: "bonjour",
      senderId: 'u1',
      content: 'Parfait ! Samedi à 14h vous conviendrait ?',
      timestamp: new Date(2026, 2, 22, 14, 0),
      read: true,
    },
    {
      id: 'm5',
      text: "bonjoiur",
      senderId: 'me',
      content: 'Oui, c\'est parfait. À samedi !',
      timestamp: new Date(2026, 2, 22, 14, 15),
      read: true,
    },
    {
      id: 'm6',
      text: "bonjour",
      senderId: 'u1',
      content: 'Merci pour votre réservation !',
      timestamp: new Date(2026, 2, 22, 14, 30),
      read: false,
    },
  ],
  conv2: [
    {
      id: 'm7',
      text: "bonjouir",
      senderId: 'me',
      content: 'Bonjour, je souhaiterais réserver vos services de traiteur pour un événement.',
      timestamp: new Date(2026, 2, 21, 9, 0),
      read: true,
    },
    {
      id: 'm8',
      text: "bonjour",
      senderId: 'u2',
      content: 'Bonjour ! Avec plaisir. Combien de personnes attendez-vous ?',
      timestamp: new Date(2026, 2, 21, 9, 30),
      read: true,
    },
    {
      id: 'm9',
      text: "bonjour",
      senderId: 'me',
      content: 'Environ 50 personnes. C\'est pour samedi prochain.',
      timestamp: new Date(2026, 2, 21, 10, 0),
      read: true,
    },
    {
      id: 'm10',
      text: "bonjour",
      senderId: 'u2',
      content: 'Le menu est confirmé pour samedi',
      timestamp: new Date(2026, 2, 21, 16, 45),
      read: true,
    },
  ],
  conv3: [
    {
      id: 'm11',
      text: "Bonjour",
      senderId: 'me',
      content: 'Bonjour, à quelle heure sera la livraison ?',
      timestamp: new Date(2026, 2, 20, 11, 0),
      read: true,
    },
    {
      id: 'm12',
      text: "Bonjour",
      senderId: 'u3',
      content: 'La décoration sera livrée à 10h',
      timestamp: new Date(2026, 2, 20, 11, 20),
      read: false,
    },
  ],
  conv4: [
    {
      id: 'm13',
      text: "Bonjour", 
      senderId: 'me',
      content: 'Bonjour, êtes-vous disponible mardi prochain ?',
      timestamp: new Date(2026, 2, 19, 9, 0),
      read: true,
    },
    {
      id: 'm14',
      text: "Bonjoiur",
      senderId: 'u4',
      content: 'D\'accord pour mardi prochain',
      timestamp: new Date(2026, 2, 19, 9, 15),
      read: true,
    },
  ],
};