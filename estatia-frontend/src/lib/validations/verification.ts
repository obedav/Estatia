import { z } from 'zod'
import { MAX_FILE_SIZE, ALLOWED_FILE_TYPES } from '@/types/verification'

// File validation helper
const fileSchema = z
  .instanceof(File)
  .refine((file) => file.size <= MAX_FILE_SIZE, {
    message: 'File must be less than 5MB'
  })
  .refine((file) => ALLOWED_FILE_TYPES.includes(file.type), {
    message: 'Only JPEG, PNG, and PDF files are allowed'
  })

const optionalFileSchema = fileSchema.nullable().optional()

// NIN Validation (11 digits)
const ninSchema = z
  .string()
  .regex(/^\d{11}$/, 'NIN must be exactly 11 digits')

// CAC Number Validation (RC/BN followed by numbers)
const cacNumberSchema = z
  .string()
  .regex(/^(RC|BN)\d{5,7}$/, 'CAC number must start with RC or BN followed by 5-7 digits')
  .optional()
  .or(z.literal(''))

// Agent Verification Form Schema
export const agentVerificationSchema = z.object({
  // Personal Info
  ninNumber: ninSchema,

  // Required Documents
  ninDocument: fileSchema,
  idCardDocument: fileSchema,

  // Business Info (optional)
  isBusinessAgent: z.boolean(),
  businessName: z.string().max(100).optional(),
  cacNumber: cacNumberSchema,
  cacDocument: optionalFileSchema,
  businessAddress: z.string().max(200).optional()
}).refine(
  (data) => {
    // If business agent, require business fields
    if (data.isBusinessAgent) {
      return (
        data.businessName &&
        data.businessName.length > 0 &&
        data.cacNumber &&
        data.cacNumber.length > 0 &&
        data.cacDocument
      )
    }
    return true
  },
  {
    message: 'Business agents must provide business name, CAC number, and CAC document',
    path: ['businessName']
  }
)

// Property Document Upload Schema
export const propertyDocumentSchema = z.object({
  documentType: z.string().min(1, 'Please select a document type'),
  document: fileSchema
})

// Property Verification Form Schema
export const propertyVerificationSchema = z.object({
  propertyId: z.string().min(1),
  documents: z
    .array(
      z.object({
        type: z.string(),
        file: z.instanceof(File)
      })
    )
    .min(1, 'Please upload at least one document')
})

// Document Re-upload Schema (for rejected documents)
export const documentReuploadSchema = z.object({
  documentId: z.string().min(1),
  document: fileSchema
})

// Inferred types
export type AgentVerificationFormData = z.infer<typeof agentVerificationSchema>
export type PropertyDocumentFormData = z.infer<typeof propertyDocumentSchema>
export type PropertyVerificationFormData = z.infer<typeof propertyVerificationSchema>
export type DocumentReuploadFormData = z.infer<typeof documentReuploadSchema>

// Validation helper
export const validateDocument = (file: File): { valid: boolean; error?: string } => {
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: 'File must be less than 5MB' }
  }

  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return { valid: false, error: 'Only JPEG, PNG, and PDF files are allowed' }
  }

  return { valid: true }
}

// Format file size helper
export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}
