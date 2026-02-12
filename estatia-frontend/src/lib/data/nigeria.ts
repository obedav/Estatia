// Nigerian Real Estate Data Structure

export interface State {
  name: string
  code: string
  capital: string
  areas: Area[]
}

export interface Area {
  name: string
  popular: boolean
  landmarks?: string[]
}

export interface PropertyType {
  id: string
  label: string
  icon: string
}

export interface PriceRange {
  min: number
  max: number
  label: string
}

// Nigerian States with Popular Areas
export const NIGERIAN_STATES: State[] = [
  {
    name: 'Lagos',
    code: 'LA',
    capital: 'Ikeja',
    areas: [
      { name: 'Lekki', popular: true, landmarks: ['Lekki Phase 1', 'Lekki Phase 2', 'Chevron', 'Jakande'] },
      { name: 'Victoria Island', popular: true, landmarks: ['VI', 'Oniru', 'Eko Atlantic'] },
      { name: 'Ikoyi', popular: true, landmarks: ['Old Ikoyi', 'Banana Island', 'Parkview'] },
      { name: 'Ikeja', popular: true, landmarks: ['GRA', 'Allen Avenue', 'Opebi', 'Adeniyi Jones'] },
      { name: 'Yaba', popular: true, landmarks: ['Sabo', 'Tejuosho', 'Akoka'] },
      { name: 'Surulere', popular: true, landmarks: ['Adeniran Ogunsanya', 'Aguda', 'Shitta'] },
      { name: 'Ajah', popular: true, landmarks: ['Sangotedo', 'Abraham Adesanya', 'Ogombo'] },
      { name: 'Ikorodu', popular: false, landmarks: ['Ikorodu Town', 'Igbogbo', 'Ijede'] },
      { name: 'Gbagada', popular: true, landmarks: ['Phase 1', 'Phase 2', 'Oworonshoki'] },
      { name: 'Magodo', popular: true, landmarks: ['Phase 1', 'Phase 2', 'Shangisha'] },
      { name: 'Ojodu', popular: false, landmarks: ['Berger', 'Ogba', 'Agidingbi'] },
      { name: 'Maryland', popular: true, landmarks: ['Anthony', 'Ilupeju'] },
      { name: 'Festac', popular: false, landmarks: ['Festac Town', 'Amuwo Odofin'] },
      { name: 'Apapa', popular: false, landmarks: ['GRA', 'Ajegunle'] },
      { name: 'Isolo', popular: false, landmarks: ['Ago Palace', 'Okota'] },
      { name: 'Oshodi', popular: false, landmarks: ['Mafoluku', 'Shogunle'] },
      { name: 'Ikotun', popular: false, landmarks: ['Egbe', 'Idimu'] },
      { name: 'Badagry', popular: false, landmarks: ['Badagry Town'] },
      { name: 'Epe', popular: false, landmarks: ['Epe Town', 'Ibeju-Lekki'] },
    ]
  },
  {
    name: 'Abuja',
    code: 'FCT',
    capital: 'Abuja',
    areas: [
      { name: 'Maitama', popular: true, landmarks: ['Maitama District'] },
      { name: 'Asokoro', popular: true, landmarks: ['Asokoro Extension'] },
      { name: 'Wuse', popular: true, landmarks: ['Wuse 2', 'Wuse Zone 1-7'] },
      { name: 'Garki', popular: true, landmarks: ['Garki 1', 'Garki 2', 'Area 1-11'] },
      { name: 'Gwarinpa', popular: true, landmarks: ['1st Avenue', '2nd Avenue', '3rd Avenue'] },
      { name: 'Jabi', popular: true, landmarks: ['Jabi Lake', 'Jabi Mall'] },
      { name: 'Utako', popular: true, landmarks: ['Utako District'] },
      { name: 'Kubwa', popular: false, landmarks: ['Phase 1-4'] },
      { name: 'Lugbe', popular: false, landmarks: ['Lugbe FHA'] },
      { name: 'Karu', popular: false, landmarks: ['Karu Site'] },
      { name: 'Nyanya', popular: false, landmarks: ['Nyanya'] },
      { name: 'Lokogoma', popular: true, landmarks: ['Lokogoma District'] },
      { name: 'Katampe', popular: true, landmarks: ['Katampe Main', 'Katampe Extension'] },
      { name: 'Life Camp', popular: true, landmarks: ['Life Camp', 'Gwarinpa Extension'] },
      { name: 'Central Area', popular: true, landmarks: ['CBD', 'Three Arms Zone'] },
    ]
  },
  {
    name: 'Rivers',
    code: 'RV',
    capital: 'Port Harcourt',
    areas: [
      { name: 'GRA Phase 1', popular: true },
      { name: 'GRA Phase 2', popular: true },
      { name: 'GRA Phase 3', popular: true },
      { name: 'Old GRA', popular: true },
      { name: 'Trans Amadi', popular: true },
      { name: 'Rumuokwuta', popular: false },
      { name: 'Rumuola', popular: false },
      { name: 'D-Line', popular: true },
      { name: 'Elekahia', popular: false },
      { name: 'Woji', popular: true },
      { name: 'Peter Odili Road', popular: true },
      { name: 'Ada George', popular: true },
    ]
  },
  {
    name: 'Oyo',
    code: 'OY',
    capital: 'Ibadan',
    areas: [
      { name: 'Bodija', popular: true },
      { name: 'Ikolaba', popular: true },
      { name: 'Jericho', popular: true },
      { name: 'Ring Road', popular: true },
      { name: 'Dugbe', popular: false },
      { name: 'Challenge', popular: false },
      { name: 'Oluyole', popular: true },
      { name: 'Akobo', popular: false },
      { name: 'Agodi', popular: true },
      { name: 'Samonda', popular: false },
    ]
  },
  {
    name: 'Ogun',
    code: 'OG',
    capital: 'Abeokuta',
    areas: [
      { name: 'Abeokuta GRA', popular: true },
      { name: 'Ijebu Ode', popular: false },
      { name: 'Sagamu', popular: false },
      { name: 'Ota', popular: true },
      { name: 'Sango Ota', popular: true },
      { name: 'Mowe', popular: true },
      { name: 'Ibafo', popular: true },
      { name: 'Arepo', popular: true },
      { name: 'Magboro', popular: false },
      { name: 'Berger', popular: true },
    ]
  },
  {
    name: 'Kaduna',
    code: 'KD',
    capital: 'Kaduna',
    areas: [
      { name: 'Barnawa', popular: true },
      { name: 'Malali', popular: true },
      { name: 'Ungwan Rimi', popular: true },
      { name: 'Sabon Tasha', popular: false },
      { name: 'Tudun Wada', popular: false },
      { name: 'Kakuri', popular: false },
    ]
  },
  {
    name: 'Kano',
    code: 'KN',
    capital: 'Kano',
    areas: [
      { name: 'Nassarawa GRA', popular: true },
      { name: 'Bompai', popular: true },
      { name: 'Fagge', popular: false },
      { name: 'Sabon Gari', popular: false },
      { name: 'Tarauni', popular: false },
    ]
  },
  {
    name: 'Enugu',
    code: 'EN',
    capital: 'Enugu',
    areas: [
      { name: 'Independence Layout', popular: true },
      { name: 'GRA', popular: true },
      { name: 'New Haven', popular: true },
      { name: 'Trans Ekulu', popular: true },
      { name: 'Achara Layout', popular: false },
      { name: 'Ogui', popular: false },
    ]
  },
  {
    name: 'Delta',
    code: 'DT',
    capital: 'Asaba',
    areas: [
      { name: 'Asaba GRA', popular: true },
      { name: 'Warri GRA', popular: true },
      { name: 'Effurun', popular: false },
      { name: 'Ughelli', popular: false },
      { name: 'Sapele', popular: false },
    ]
  },
  {
    name: 'Edo',
    code: 'ED',
    capital: 'Benin City',
    areas: [
      { name: 'GRA', popular: true },
      { name: 'Ugbowo', popular: false },
      { name: 'Ring Road', popular: true },
      { name: 'Sapele Road', popular: false },
      { name: 'Uselu', popular: false },
    ]
  },
  {
    name: 'Anambra',
    code: 'AN',
    capital: 'Awka',
    areas: [
      { name: 'Awka GRA', popular: true },
      { name: 'Onitsha GRA', popular: true },
      { name: 'Fegge', popular: false },
      { name: 'Nnewi', popular: false },
    ]
  },
  {
    name: 'Cross River',
    code: 'CR',
    capital: 'Calabar',
    areas: [
      { name: 'State Housing', popular: true },
      { name: 'Calabar Municipal', popular: true },
      { name: 'Marian', popular: false },
      { name: 'Ekorinim', popular: false },
    ]
  },
]

// Property Types
export const PROPERTY_TYPES: PropertyType[] = [
  { id: 'flat', label: 'Flat / Apartment', icon: 'building' },
  { id: 'house', label: 'House', icon: 'home' },
  { id: 'duplex', label: 'Duplex', icon: 'home' },
  { id: 'bungalow', label: 'Bungalow', icon: 'home' },
  { id: 'terrace', label: 'Terrace', icon: 'building' },
  { id: 'detached', label: 'Detached House', icon: 'home' },
  { id: 'semi-detached', label: 'Semi-Detached', icon: 'home' },
  { id: 'penthouse', label: 'Penthouse', icon: 'building' },
  { id: 'studio', label: 'Studio / Self Contain', icon: 'building' },
  { id: 'mini-flat', label: 'Mini Flat', icon: 'building' },
  { id: 'mansion', label: 'Mansion', icon: 'home' },
  { id: 'commercial', label: 'Commercial Property', icon: 'store' },
  { id: 'office', label: 'Office Space', icon: 'briefcase' },
  { id: 'shop', label: 'Shop', icon: 'store' },
  { id: 'warehouse', label: 'Warehouse', icon: 'warehouse' },
  { id: 'land', label: 'Land', icon: 'map' },
]

// Listing Types
export const LISTING_TYPES = [
  { id: 'rent', label: 'For Rent' },
  { id: 'sale', label: 'For Sale' },
  { id: 'shortlet', label: 'Short Let' },
] as const

export type ListingType = typeof LISTING_TYPES[number]['id']

// Bedroom Options
export const BEDROOM_OPTIONS = [
  { value: 'studio', label: 'Studio' },
  { value: '1', label: '1 Bedroom' },
  { value: '2', label: '2 Bedrooms' },
  { value: '3', label: '3 Bedrooms' },
  { value: '4', label: '4 Bedrooms' },
  { value: '5', label: '5 Bedrooms' },
  { value: '6+', label: '6+ Bedrooms' },
]

// Price Ranges for Rent (Annual)
export const RENT_PRICE_RANGES: PriceRange[] = [
  { min: 0, max: 500000, label: 'Under ₦500k' },
  { min: 500000, max: 1000000, label: '₦500k - ₦1M' },
  { min: 1000000, max: 2000000, label: '₦1M - ₦2M' },
  { min: 2000000, max: 3500000, label: '₦2M - ₦3.5M' },
  { min: 3500000, max: 5000000, label: '₦3.5M - ₦5M' },
  { min: 5000000, max: 10000000, label: '₦5M - ₦10M' },
  { min: 10000000, max: 20000000, label: '₦10M - ₦20M' },
  { min: 20000000, max: Infinity, label: '₦20M+' },
]

// Price Ranges for Sale
export const SALE_PRICE_RANGES: PriceRange[] = [
  { min: 0, max: 20000000, label: 'Under ₦20M' },
  { min: 20000000, max: 50000000, label: '₦20M - ₦50M' },
  { min: 50000000, max: 100000000, label: '₦50M - ₦100M' },
  { min: 100000000, max: 200000000, label: '₦100M - ₦200M' },
  { min: 200000000, max: 500000000, label: '₦200M - ₦500M' },
  { min: 500000000, max: 1000000000, label: '₦500M - ₦1B' },
  { min: 1000000000, max: Infinity, label: '₦1B+' },
]

// Property Features/Amenities
export const PROPERTY_FEATURES = [
  // Basic
  { id: 'furnished', label: 'Furnished', category: 'basic' },
  { id: 'serviced', label: 'Serviced', category: 'basic' },
  { id: 'newly-built', label: 'Newly Built', category: 'basic' },

  // Utilities
  { id: '24hr-power', label: '24hr Power Supply', category: 'utilities' },
  { id: 'generator', label: 'Generator', category: 'utilities' },
  { id: 'solar', label: 'Solar Power', category: 'utilities' },
  { id: 'water', label: 'Running Water', category: 'utilities' },
  { id: 'borehole', label: 'Borehole', category: 'utilities' },

  // Security
  { id: 'security', label: '24hr Security', category: 'security' },
  { id: 'cctv', label: 'CCTV', category: 'security' },
  { id: 'gated', label: 'Gated Estate', category: 'security' },
  { id: 'security-door', label: 'Security Door', category: 'security' },

  // Parking
  { id: 'parking', label: 'Parking Space', category: 'parking' },
  { id: 'garage', label: 'Garage', category: 'parking' },
  { id: 'carport', label: 'Car Port', category: 'parking' },

  // Outdoor
  { id: 'swimming-pool', label: 'Swimming Pool', category: 'outdoor' },
  { id: 'garden', label: 'Garden', category: 'outdoor' },
  { id: 'balcony', label: 'Balcony', category: 'outdoor' },
  { id: 'terrace', label: 'Terrace', category: 'outdoor' },

  // Indoor
  { id: 'ac', label: 'Air Conditioning', category: 'indoor' },
  { id: 'gym', label: 'Gym', category: 'indoor' },
  { id: 'elevator', label: 'Elevator', category: 'indoor' },
  { id: 'modern-kitchen', label: 'Modern Kitchen', category: 'indoor' },
  { id: 'fitted-kitchen', label: 'Fitted Kitchen', category: 'indoor' },
  { id: 'wardrobe', label: 'Built-in Wardrobe', category: 'indoor' },
  { id: 'pop-ceiling', label: 'POP Ceiling', category: 'indoor' },

  // Other
  { id: 'boys-quarters', label: "Boys' Quarters (BQ)", category: 'other' },
  { id: 'prepaid-meter', label: 'Prepaid Meter', category: 'other' },
]

// Document Types for Property
export const DOCUMENT_TYPES = [
  { id: 'c-of-o', label: 'Certificate of Occupancy (C of O)' },
  { id: 'governor-consent', label: "Governor's Consent" },
  { id: 'survey', label: 'Survey Plan' },
  { id: 'deed', label: 'Deed of Assignment' },
  { id: 'receipt', label: 'Purchase Receipt' },
  { id: 'family-receipt', label: 'Family Receipt' },
  { id: 'excision', label: 'Excision' },
  { id: 'gazette', label: 'Gazette' },
  { id: 'registered-survey', label: 'Registered Survey' },
]

// Agent Verification Status
export const VERIFICATION_STATUS = {
  UNVERIFIED: 'unverified',
  PENDING: 'pending',
  VERIFIED: 'verified',
  REJECTED: 'rejected',
} as const

// Listing Status
export const LISTING_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  RENTED: 'rented',
  SOLD: 'sold',
  INACTIVE: 'inactive',
} as const

// Format price to Naira
export function formatNaira(amount: number): string {
  if (amount >= 1000000000) {
    return `₦${(amount / 1000000000).toFixed(1)}B`
  }
  if (amount >= 1000000) {
    return `₦${(amount / 1000000).toFixed(1)}M`
  }
  if (amount >= 1000) {
    return `₦${(amount / 1000).toFixed(0)}K`
  }
  return `₦${amount.toLocaleString()}`
}

// Format full price
export function formatFullNaira(amount: number): string {
  return `₦${amount.toLocaleString()}`
}

// Get popular areas for quick search
export function getPopularAreas(): { state: string; area: string }[] {
  const popular: { state: string; area: string }[] = []

  NIGERIAN_STATES.forEach(state => {
    state.areas
      .filter(area => area.popular)
      .forEach(area => {
        popular.push({ state: state.name, area: area.name })
      })
  })

  return popular
}

// Get areas by state
export function getAreasByState(stateName: string): Area[] {
  const state = NIGERIAN_STATES.find(s => s.name === stateName)
  return state?.areas || []
}

// Search locations
export function searchLocations(query: string): { type: 'state' | 'area'; state: string; area?: string }[] {
  const results: { type: 'state' | 'area'; state: string; area?: string }[] = []
  const lowerQuery = query.toLowerCase()

  NIGERIAN_STATES.forEach(state => {
    // Match state name
    if (state.name.toLowerCase().includes(lowerQuery)) {
      results.push({ type: 'state', state: state.name })
    }

    // Match areas
    state.areas.forEach(area => {
      if (area.name.toLowerCase().includes(lowerQuery)) {
        results.push({ type: 'area', state: state.name, area: area.name })
      }

      // Match landmarks
      area.landmarks?.forEach(landmark => {
        if (landmark.toLowerCase().includes(lowerQuery)) {
          results.push({ type: 'area', state: state.name, area: area.name })
        }
      })
    })
  })

  // Remove duplicates
  const unique = results.filter((item, index, self) =>
    index === self.findIndex(t => t.state === item.state && t.area === item.area)
  )

  return unique.slice(0, 10) // Limit to 10 results
}

// Generate WhatsApp link
export function generateWhatsAppLink(phone: string, propertyTitle: string, propertyUrl?: string): string {
  // Clean phone number - ensure it starts with country code
  let cleanPhone = phone.replace(/\D/g, '')

  // Add Nigeria country code if not present
  if (cleanPhone.startsWith('0')) {
    cleanPhone = '234' + cleanPhone.substring(1)
  } else if (!cleanPhone.startsWith('234')) {
    cleanPhone = '234' + cleanPhone
  }

  const message = encodeURIComponent(
    `Hi, I'm interested in this property: ${propertyTitle}${propertyUrl ? `\n${propertyUrl}` : ''}\n\nPlease send me more details.`
  )

  return `https://wa.me/${cleanPhone}?text=${message}`
}

// Generate call link
export function generateCallLink(phone: string): string {
  let cleanPhone = phone.replace(/\D/g, '')

  if (cleanPhone.startsWith('0')) {
    cleanPhone = '+234' + cleanPhone.substring(1)
  } else if (!cleanPhone.startsWith('234') && !cleanPhone.startsWith('+')) {
    cleanPhone = '+234' + cleanPhone
  } else if (cleanPhone.startsWith('234')) {
    cleanPhone = '+' + cleanPhone
  }

  return `tel:${cleanPhone}`
}

// Property interface for Nigerian market
export interface NigerianProperty {
  id: string
  title: string
  description: string

  // Pricing
  price: number
  priceType: 'annual' | 'monthly' | 'total' // annual for rent, total for sale
  listingType: ListingType
  agencyFee?: number // In percentage or fixed amount
  cautionFee?: number
  serviceCharge?: number

  // Location
  state: string
  area: string
  address: string
  landmark?: string
  hideExactLocation: boolean // For security

  // Property Details
  propertyType: string
  bedrooms: number
  bathrooms: number
  toilets: number
  parkingSpaces: number
  squareMeters?: number

  // Features
  features: string[]

  // Documents
  documents: string[]

  // Media
  images: string[]
  videoUrl?: string
  virtualTourUrl?: string

  // Agent/Owner
  agentId: string
  agentName: string
  agentPhone: string
  agentWhatsApp?: string
  agentPhoto?: string
  isVerifiedAgent: boolean
  companyName?: string

  // Status
  status: keyof typeof LISTING_STATUS
  isFeatured: boolean
  inspectionAvailable: boolean

  // Timestamps
  createdAt: Date
  updatedAt: Date
  approvedAt?: Date

  // Stats
  views: number
  inquiries: number
  saves: number
}

// Sample properties for development
export const SAMPLE_PROPERTIES: NigerianProperty[] = [
  {
    id: '1',
    title: 'Luxury 3 Bedroom Flat in Lekki Phase 1',
    description: 'Beautifully furnished 3 bedroom apartment with modern amenities. Located in a serene environment with 24/7 security and power supply. The apartment features a spacious living room, fitted kitchen, and all rooms en-suite.',
    price: 4500000,
    priceType: 'annual',
    listingType: 'rent',
    agencyFee: 10,
    cautionFee: 500000,
    serviceCharge: 1000000,
    state: 'Lagos',
    area: 'Lekki',
    address: 'Off Admiralty Way, Lekki Phase 1',
    landmark: 'Close to Lekki Phase 1 Mall',
    hideExactLocation: false,
    propertyType: 'flat',
    bedrooms: 3,
    bathrooms: 3,
    toilets: 4,
    parkingSpaces: 2,
    squareMeters: 150,
    features: ['furnished', 'serviced', '24hr-power', 'security', 'swimming-pool', 'gym', 'ac', 'fitted-kitchen'],
    documents: ['c-of-o', 'governor-consent'],
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800',
    ],
    agentId: 'agent-1',
    agentName: 'Chidi Okonkwo',
    agentPhone: '08012345678',
    agentWhatsApp: '08012345678',
    isVerifiedAgent: true,
    companyName: 'Prime Realty Ltd',
    status: 'APPROVED',
    isFeatured: true,
    inspectionAvailable: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
    approvedAt: new Date('2024-01-16'),
    views: 1250,
    inquiries: 45,
    saves: 89,
  },
  {
    id: '2',
    title: 'Modern 4 Bedroom Duplex For Sale in Ajah',
    description: 'Brand new 4 bedroom semi-detached duplex with BQ. Features include modern architecture, spacious compound, and quality finishing. Located in a well-developed estate with good road network.',
    price: 85000000,
    priceType: 'total',
    listingType: 'sale',
    state: 'Lagos',
    area: 'Ajah',
    address: 'Sangotedo, Ajah',
    landmark: 'Near Shoprite Sangotedo',
    hideExactLocation: true,
    propertyType: 'duplex',
    bedrooms: 4,
    bathrooms: 4,
    toilets: 5,
    parkingSpaces: 3,
    squareMeters: 300,
    features: ['newly-built', 'gated', 'borehole', 'security', 'boys-quarters', 'fitted-kitchen', 'pop-ceiling'],
    documents: ['governor-consent', 'survey', 'deed'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    ],
    agentId: 'agent-2',
    agentName: 'Amaka Eze',
    agentPhone: '08098765432',
    agentWhatsApp: '08098765432',
    isVerifiedAgent: true,
    companyName: 'Eze Properties',
    status: 'APPROVED',
    isFeatured: true,
    inspectionAvailable: true,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18'),
    approvedAt: new Date('2024-01-11'),
    views: 890,
    inquiries: 23,
    saves: 67,
  },
  {
    id: '3',
    title: 'Spacious Self Contain in Yaba',
    description: 'Clean and spacious self-contained apartment perfect for students and young professionals. Located close to UNILAG and Yaba Tech. Prepaid meter available.',
    price: 450000,
    priceType: 'annual',
    listingType: 'rent',
    agencyFee: 10,
    cautionFee: 100000,
    state: 'Lagos',
    area: 'Yaba',
    address: 'Akoka, Yaba',
    landmark: 'Close to UNILAG',
    hideExactLocation: false,
    propertyType: 'studio',
    bedrooms: 1,
    bathrooms: 1,
    toilets: 1,
    parkingSpaces: 0,
    squareMeters: 35,
    features: ['prepaid-meter', 'water', 'security-door'],
    documents: [],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    ],
    agentId: 'agent-3',
    agentName: 'Tunde Adeyemi',
    agentPhone: '07055566677',
    isVerifiedAgent: false,
    status: 'APPROVED',
    isFeatured: false,
    inspectionAvailable: true,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
    approvedAt: new Date('2024-01-21'),
    views: 456,
    inquiries: 15,
    saves: 23,
  },
  {
    id: '4',
    title: '5 Bedroom Detached House in Maitama, Abuja',
    description: 'Exquisite 5 bedroom fully detached duplex in the heart of Maitama. Diplomatic zone location with excellent finishing and expansive compound. Ideal for diplomats and executives.',
    price: 350000000,
    priceType: 'total',
    listingType: 'sale',
    state: 'Abuja',
    area: 'Maitama',
    address: 'Maitama District',
    hideExactLocation: true,
    propertyType: 'detached',
    bedrooms: 5,
    bathrooms: 6,
    toilets: 7,
    parkingSpaces: 5,
    squareMeters: 600,
    features: ['furnished', '24hr-power', 'swimming-pool', 'security', 'cctv', 'gym', 'garden', 'boys-quarters', 'elevator'],
    documents: ['c-of-o', 'governor-consent', 'survey'],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
    ],
    agentId: 'agent-4',
    agentName: 'Ibrahim Musa',
    agentPhone: '08033445566',
    agentWhatsApp: '08033445566',
    isVerifiedAgent: true,
    companyName: 'Abuja Premier Homes',
    status: 'APPROVED',
    isFeatured: true,
    inspectionAvailable: true,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-15'),
    approvedAt: new Date('2024-01-06'),
    views: 567,
    inquiries: 8,
    saves: 45,
  },
  {
    id: '5',
    title: 'Short Let: Luxury 2 Bed Apartment in Victoria Island',
    description: 'Fully serviced luxury apartment available for short stays. Perfect for business travelers and tourists. Comes with Netflix, WiFi, and daily cleaning.',
    price: 150000,
    priceType: 'monthly',
    listingType: 'shortlet',
    state: 'Lagos',
    area: 'Victoria Island',
    address: 'Oniru, Victoria Island',
    landmark: 'Near Oniru Beach',
    hideExactLocation: false,
    propertyType: 'flat',
    bedrooms: 2,
    bathrooms: 2,
    toilets: 3,
    parkingSpaces: 1,
    squareMeters: 120,
    features: ['furnished', 'serviced', '24hr-power', 'ac', 'security', 'gym', 'swimming-pool', 'fitted-kitchen'],
    documents: [],
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800',
    ],
    agentId: 'agent-5',
    agentName: 'Funke Adewale',
    agentPhone: '09011223344',
    agentWhatsApp: '09011223344',
    isVerifiedAgent: true,
    companyName: 'VI Shortlets',
    status: 'APPROVED',
    isFeatured: false,
    inspectionAvailable: false,
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-22'),
    approvedAt: new Date('2024-01-19'),
    views: 789,
    inquiries: 34,
    saves: 56,
  },
  {
    id: '6',
    title: 'Commercial Shop Space in Ikeja',
    description: 'Prime commercial shop space available for rent in a busy plaza. High foot traffic location perfect for retail business. Prepaid meter available.',
    price: 2000000,
    priceType: 'annual',
    listingType: 'rent',
    agencyFee: 10,
    state: 'Lagos',
    area: 'Ikeja',
    address: 'Allen Avenue, Ikeja',
    landmark: 'Allen Avenue Junction',
    hideExactLocation: false,
    propertyType: 'shop',
    bedrooms: 0,
    bathrooms: 1,
    toilets: 1,
    parkingSpaces: 0,
    squareMeters: 50,
    features: ['prepaid-meter', '24hr-power'],
    documents: [],
    images: [
      'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800',
    ],
    agentId: 'agent-1',
    agentName: 'Chidi Okonkwo',
    agentPhone: '08012345678',
    agentWhatsApp: '08012345678',
    isVerifiedAgent: true,
    companyName: 'Prime Realty Ltd',
    status: 'APPROVED',
    isFeatured: false,
    inspectionAvailable: true,
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    approvedAt: new Date('2024-01-13'),
    views: 234,
    inquiries: 12,
    saves: 18,
  },
]
