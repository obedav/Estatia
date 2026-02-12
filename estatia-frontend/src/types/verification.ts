// Verification Types for Agent and Property Verification

export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected'

export interface VerificationDocument {
  id: string
  type: DocumentType
  fileName: string
  fileSize: number
  mimeType: string
  uploadedAt: string
  status: VerificationStatus
  rejectionReason?: string
  file?: File
  preview?: string
  uploadProgress?: number
}

export type DocumentType =
  | 'nin'           // National Identification Number
  | 'cac'           // Corporate Affairs Commission certificate
  | 'id-card'       // Government-issued ID card
  | 'passport'      // International passport
  | 'drivers-license' // Driver's license
  | 'c-of-o'        // Certificate of Occupancy
  | 'governor-consent' // Governor's Consent
  | 'survey'        // Survey Plan
  | 'deed'          // Deed of Assignment
  | 'receipt'       // Purchase Receipt
  | 'family-receipt' // Family Receipt
  | 'excision'      // Excision
  | 'gazette'       // Gazette
  | 'registered-survey' // Registered Survey

export interface AgentVerification {
  id: string
  agentId: string
  status: VerificationStatus
  submittedAt: string
  reviewedAt?: string
  reviewedBy?: string

  // Personal documents
  ninDocument?: VerificationDocument
  idCardDocument?: VerificationDocument

  // Business documents (optional)
  cacDocument?: VerificationDocument
  businessLicense?: VerificationDocument

  // Additional info
  ninNumber?: string
  cacNumber?: string
  businessName?: string
  businessAddress?: string

  // Review notes
  reviewNotes?: string
  rejectionReason?: string
}

export interface PropertyVerification {
  id: string
  propertyId: string
  status: VerificationStatus
  submittedAt: string
  reviewedAt?: string
  reviewedBy?: string

  // Property documents
  documents: VerificationDocument[]

  // Review notes
  reviewNotes?: string
  rejectionReason?: string
}

export interface VerificationFormData {
  // Personal Info
  ninNumber: string

  // Documents
  ninDocument: File | null
  idCardDocument: File | null

  // Business Info (optional)
  isBusinessAgent: boolean
  businessName: string
  cacNumber: string
  cacDocument: File | null
  businessAddress: string
}

export const AGENT_DOCUMENT_TYPES: { id: DocumentType; label: string; required: boolean }[] = [
  { id: 'nin', label: 'NIN Slip / National ID Card', required: true },
  { id: 'id-card', label: 'Government-issued ID', required: true },
  { id: 'cac', label: 'CAC Certificate (for registered agents)', required: false },
]

export const PROPERTY_DOCUMENT_TYPES: { id: DocumentType; label: string }[] = [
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

export const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'application/pdf']
export const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.pdf']

export interface VerificationState {
  agentVerification: AgentVerification | null
  propertyVerifications: PropertyVerification[]
  isLoading: boolean
  isSubmitting: boolean
  error: string | null
  uploadProgress: Record<string, number>
}

export const initialVerificationState: VerificationState = {
  agentVerification: null,
  propertyVerifications: [],
  isLoading: false,
  isSubmitting: false,
  error: null,
  uploadProgress: {}
}
