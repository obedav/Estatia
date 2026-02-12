import { z } from 'zod'

// Step 1: Basic Info Validation
export const basicInfoSchema = z.object({
  title: z
    .string()
    .min(10, 'Title must be at least 10 characters')
    .max(100, 'Title must be less than 100 characters'),
  description: z
    .string()
    .min(50, 'Description must be at least 50 characters')
    .max(2000, 'Description must be less than 2000 characters'),
  listingType: z.enum(['rent', 'sale', 'shortlet'], {
    required_error: 'Please select a listing type'
  }),
  propertyType: z.string().min(1, 'Please select a property type')
})

// Step 2: Location Validation
export const locationSchema = z.object({
  state: z.string().min(1, 'Please select a state'),
  area: z.string().min(1, 'Please select an area'),
  address: z
    .string()
    .min(10, 'Address must be at least 10 characters')
    .max(200, 'Address must be less than 200 characters'),
  landmark: z.string().optional(),
  hideExactLocation: z.boolean()
})

// Step 3: Details Validation
export const detailsSchema = z.object({
  price: z
    .number({ required_error: 'Price is required' })
    .positive('Price must be greater than 0'),
  priceType: z.enum(['annual', 'monthly', 'total']),
  agencyFee: z.number().min(0).max(100).optional(),
  cautionFee: z.number().min(0).optional(),
  serviceCharge: z.number().min(0).optional(),
  bedrooms: z.number().min(0).max(20),
  bathrooms: z.number().min(0).max(20),
  toilets: z.number().min(0).max(20),
  parkingSpaces: z.number().min(0).max(20),
  squareMeters: z.number().min(0).optional(),
  features: z.array(z.string()),
  documents: z.array(z.string())
})

// Step 4: Media Validation
export const mediaSchema = z.object({
  images: z
    .array(
      z.object({
        id: z.string(),
        file: z.instanceof(File).nullable(),
        preview: z.string(),
        uploaded: z.boolean(),
        uploadProgress: z.number(),
        error: z.string().nullable()
      })
    )
    .min(1, 'Please upload at least 1 image')
    .max(20, 'Maximum 20 images allowed'),
  videoUrl: z
    .string()
    .url('Please enter a valid URL')
    .optional()
    .or(z.literal('')),
  virtualTourUrl: z
    .string()
    .url('Please enter a valid URL')
    .optional()
    .or(z.literal(''))
})

// Full form schema (for final validation)
export const propertyListingSchema = z.object({
  // Basic Info
  title: z.string().min(10).max(100),
  description: z.string().min(50).max(2000),
  listingType: z.enum(['rent', 'sale', 'shortlet']),
  propertyType: z.string().min(1),

  // Location
  state: z.string().min(1),
  area: z.string().min(1),
  address: z.string().min(10).max(200),
  landmark: z.string().optional(),
  hideExactLocation: z.boolean(),

  // Details
  price: z.number().positive(),
  priceType: z.enum(['annual', 'monthly', 'total']),
  agencyFee: z.number().min(0).max(100).optional(),
  cautionFee: z.number().min(0).optional(),
  serviceCharge: z.number().min(0).optional(),
  bedrooms: z.number().min(0).max(20),
  bathrooms: z.number().min(0).max(20),
  toilets: z.number().min(0).max(20),
  parkingSpaces: z.number().min(0).max(20),
  squareMeters: z.number().min(0).optional(),
  features: z.array(z.string()),
  documents: z.array(z.string()),

  // Media
  images: z.array(z.any()).min(1).max(20),
  videoUrl: z.string().optional(),
  virtualTourUrl: z.string().optional()
})

// Inferred types
export type BasicInfoFormData = z.infer<typeof basicInfoSchema>
export type LocationFormData = z.infer<typeof locationSchema>
export type DetailsFormData = z.infer<typeof detailsSchema>
export type MediaFormData = z.infer<typeof mediaSchema>
export type PropertyListingFormData = z.infer<typeof propertyListingSchema>

// Validation helper for each step
export const validateStep = (step: number, data: any): { valid: boolean; errors: Record<string, string> } => {
  let schema: z.ZodSchema

  switch (step) {
    case 0:
      schema = basicInfoSchema
      break
    case 1:
      schema = locationSchema
      break
    case 2:
      schema = detailsSchema
      break
    case 3:
      schema = mediaSchema
      break
    default:
      return { valid: true, errors: {} }
  }

  const result = schema.safeParse(data)

  if (result.success) {
    return { valid: true, errors: {} }
  }

  const errors: Record<string, string> = {}
  result.error.issues.forEach((issue) => {
    const path = issue.path.join('.')
    errors[path] = issue.message
  })

  return { valid: false, errors }
}
