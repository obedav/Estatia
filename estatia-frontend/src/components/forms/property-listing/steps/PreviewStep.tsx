'use client'

import { useWizard } from '../PropertyListingWizard'
import { SimpleImageGrid } from '@/components/ui/ImagePreview'
import {
  PROPERTY_TYPES,
  LISTING_TYPES,
  PROPERTY_FEATURES,
  DOCUMENT_TYPES,
  formatNaira,
  formatFullNaira
} from '@/lib/data/nigeria'
import {
  MapPin,
  Bed,
  Bath,
  Car,
  Ruler,
  Check,
  Edit2,
  Video,
  View,
  FileText
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function PreviewStep() {
  const { formData, goToStep } = useWizard()

  // Get display labels
  const listingTypeLabel = LISTING_TYPES.find((t) => t.id === formData.listingType)?.label || ''
  const propertyTypeLabel = PROPERTY_TYPES.find((t) => t.id === formData.propertyType)?.label || ''

  const getFeatureLabel = (id: string) => {
    return PROPERTY_FEATURES.find((f) => f.id === id)?.label || id
  }

  const getDocumentLabel = (id: string) => {
    return DOCUMENT_TYPES.find((d) => d.id === id)?.label || id
  }

  const imagePreviews = formData.images.map((img) => img.preview)

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Preview Your Listing</h2>
        <p className="text-sm text-gray-500 mt-1">
          Review all details before submitting
        </p>
      </div>

      {/* Property Card Preview */}
      <div className="border border-gray-200 rounded-2xl overflow-hidden">
        {/* Images */}
        {imagePreviews.length > 0 && (
          <div className="p-4 bg-gray-50">
            <SimpleImageGrid images={imagePreviews} />
          </div>
        )}

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <span
                className={cn(
                  'inline-block px-3 py-1 rounded-full text-sm font-medium mb-2',
                  formData.listingType === 'sale'
                    ? 'bg-green-100 text-green-700'
                    : formData.listingType === 'rent'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-purple-100 text-purple-700'
                )}
              >
                {listingTypeLabel}
              </span>
              <h3 className="text-xl font-semibold text-gray-900">{formData.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{propertyTypeLabel}</p>
            </div>
            <button
              type="button"
              onClick={() => goToStep(0)}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <Edit2 className="h-4 w-4" />
            </button>
          </div>

          {/* Location */}
          <div className="flex items-start gap-2">
            <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
            <div>
              <p className="text-gray-900">
                {formData.hideExactLocation
                  ? `${formData.area}, ${formData.state}`
                  : `${formData.address}, ${formData.area}, ${formData.state}`}
              </p>
              {formData.landmark && (
                <p className="text-sm text-gray-500">Near {formData.landmark}</p>
              )}
              {formData.hideExactLocation && (
                <p className="text-xs text-gray-400 mt-1">(Exact address hidden)</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => goToStep(1)}
              className="ml-auto p-2 text-gray-400 hover:text-gray-600"
            >
              <Edit2 className="h-4 w-4" />
            </button>
          </div>

          {/* Price */}
          <div className="p-4 bg-blue-50 rounded-xl">
            <p className="text-3xl font-bold text-blue-600">
              {formatNaira(formData.price)}
              {formData.listingType === 'rent' && (
                <span className="text-lg font-normal text-blue-400">
                  /{formData.priceType === 'annual' ? 'year' : 'month'}
                </span>
              )}
            </p>
            {formData.listingType === 'rent' && (
              <div className="mt-2 text-sm text-blue-600 space-y-1">
                {formData.agencyFee > 0 && <p>Agency Fee: {formData.agencyFee}%</p>}
                {formData.cautionFee > 0 && (
                  <p>Caution Fee: {formatFullNaira(formData.cautionFee)}</p>
                )}
                {formData.serviceCharge > 0 && (
                  <p>Service Charge: {formatFullNaira(formData.serviceCharge)}</p>
                )}
              </div>
            )}
          </div>

          {/* Specifications */}
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Bed className="h-5 w-5" />
              <span>
                {formData.bedrooms === 0 ? 'Studio' : `${formData.bedrooms} Beds`}
              </span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Bath className="h-5 w-5" />
              <span>{formData.bathrooms} Baths</span>
            </div>
            {formData.parkingSpaces > 0 && (
              <div className="flex items-center gap-2 text-gray-600">
                <Car className="h-5 w-5" />
                <span>{formData.parkingSpaces} Parking</span>
              </div>
            )}
            {formData.squareMeters > 0 && (
              <div className="flex items-center gap-2 text-gray-600">
                <Ruler className="h-5 w-5" />
                <span>{formData.squareMeters} sqm</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => goToStep(2)}
              className="ml-auto p-2 text-gray-400 hover:text-gray-600"
            >
              <Edit2 className="h-4 w-4" />
            </button>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-2">Description</h4>
            <p className="text-gray-600 text-sm whitespace-pre-line">
              {formData.description}
            </p>
          </div>

          {/* Features */}
          {formData.features.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">
                Features & Amenities
              </h4>
              <div className="flex flex-wrap gap-2">
                {formData.features.map((feature) => (
                  <span
                    key={feature}
                    className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700"
                  >
                    <Check className="h-3 w-3 text-green-600" />
                    {getFeatureLabel(feature)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Documents */}
          {formData.documents.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">
                Available Documents
              </h4>
              <div className="flex flex-wrap gap-2">
                {formData.documents.map((doc) => (
                  <span
                    key={doc}
                    className="flex items-center gap-1 px-3 py-1 bg-green-50 rounded-full text-sm text-green-700"
                  >
                    <FileText className="h-3 w-3" />
                    {getDocumentLabel(doc)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Media Links */}
          {(formData.videoUrl || formData.virtualTourUrl) && (
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Media</h4>
              <div className="flex flex-wrap gap-3">
                {formData.videoUrl && (
                  <a
                    href={formData.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg text-sm hover:bg-red-100 transition-colors"
                  >
                    <Video className="h-4 w-4" />
                    Video Tour
                  </a>
                )}
                {formData.virtualTourUrl && (
                  <a
                    href={formData.virtualTourUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm hover:bg-blue-100 transition-colors"
                  >
                    <View className="h-4 w-4" />
                    Virtual Tour
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => goToStep(3)}
                className="mt-2 text-sm text-gray-500 hover:text-gray-700 underline"
              >
                Edit media
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Submission Summary */}
      <div className="p-4 bg-green-50 rounded-xl">
        <h4 className="text-sm font-medium text-green-900 mb-2">Ready to Submit</h4>
        <p className="text-sm text-green-700">
          Your listing will be reviewed by our team before going live. This usually
          takes 24-48 hours. You will receive an email notification once your listing
          is approved.
        </p>
      </div>

      {/* Checklist */}
      <div className="p-4 bg-gray-50 rounded-xl">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Submission Checklist</h4>
        <ul className="space-y-2">
          {[
            { label: 'Title and description added', done: !!formData.title && !!formData.description },
            { label: 'Location specified', done: !!formData.state && !!formData.area },
            { label: 'Price set', done: formData.price > 0 },
            { label: 'At least 1 photo uploaded', done: formData.images.length > 0 }
          ].map((item, index) => (
            <li
              key={index}
              className={cn(
                'flex items-center gap-2 text-sm',
                item.done ? 'text-green-700' : 'text-gray-500'
              )}
            >
              <Check
                className={cn(
                  'h-4 w-4',
                  item.done ? 'text-green-600' : 'text-gray-300'
                )}
              />
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
