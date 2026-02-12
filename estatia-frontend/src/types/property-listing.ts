// Property Listing Types for Multi-step Wizard

import { ListingType } from '@/lib/data/nigeria'

export interface PropertyListingFormData {
  // Step 1: Basic Info
  title: string
  description: string
  listingType: ListingType
  propertyType: string

  // Step 2: Location
  state: string
  area: string
  address: string
  landmark: string
  hideExactLocation: boolean

  // Step 3: Details
  price: number
  priceType: 'annual' | 'monthly' | 'total'
  agencyFee: number
  cautionFee: number
  serviceCharge: number
  bedrooms: number
  bathrooms: number
  toilets: number
  parkingSpaces: number
  squareMeters: number
  features: string[]
  documents: string[]

  // Step 4: Media
  images: PropertyImage[]
  videoUrl: string
  virtualTourUrl: string

  // Step 5: Preview & Submit (no additional fields)
}

export interface PropertyImage {
  id: string
  file: File | null
  preview: string
  uploaded: boolean
  uploadProgress: number
  error: string | null
}

export type PropertyListingStep =
  | 'basic-info'
  | 'location'
  | 'details'
  | 'media'
  | 'preview'

export interface StepConfig {
  id: PropertyListingStep
  title: string
  description: string
  icon: string
}

export const LISTING_STEPS: StepConfig[] = [
  {
    id: 'basic-info',
    title: 'Basic Info',
    description: 'Property title and type',
    icon: 'info'
  },
  {
    id: 'location',
    title: 'Location',
    description: 'Property address',
    icon: 'map-pin'
  },
  {
    id: 'details',
    title: 'Details',
    description: 'Price and features',
    icon: 'list'
  },
  {
    id: 'media',
    title: 'Media',
    description: 'Photos and videos',
    icon: 'image'
  },
  {
    id: 'preview',
    title: 'Preview',
    description: 'Review and submit',
    icon: 'eye'
  }
]

export interface WizardContextType {
  currentStep: number
  formData: PropertyListingFormData
  setFormData: (data: Partial<PropertyListingFormData>) => void
  nextStep: () => void
  prevStep: () => void
  goToStep: (step: number) => void
  isStepValid: (step: number) => boolean
  isSubmitting: boolean
  submitError: string | null
  submitListing: () => Promise<void>
}

export const initialPropertyListingData: PropertyListingFormData = {
  // Basic Info
  title: '',
  description: '',
  listingType: 'rent',
  propertyType: '',

  // Location
  state: '',
  area: '',
  address: '',
  landmark: '',
  hideExactLocation: false,

  // Details
  price: 0,
  priceType: 'annual',
  agencyFee: 10,
  cautionFee: 0,
  serviceCharge: 0,
  bedrooms: 0,
  bathrooms: 0,
  toilets: 0,
  parkingSpaces: 0,
  squareMeters: 0,
  features: [],
  documents: [],

  // Media
  images: [],
  videoUrl: '',
  virtualTourUrl: ''
}

export interface PropertyListingState {
  formData: PropertyListingFormData
  currentStep: number
  isSubmitting: boolean
  submitError: string | null
  isDraft: boolean
  draftId: string | null
  lastSaved: string | null
}
