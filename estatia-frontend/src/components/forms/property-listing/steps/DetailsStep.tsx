'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useWizard } from '../PropertyListingWizard'
import { detailsSchema, DetailsFormData } from '@/lib/validations/property-listing'
import { PROPERTY_FEATURES, DOCUMENT_TYPES, formatNaira } from '@/lib/data/nigeria'
import { cn } from '@/lib/utils'
import { Bed, Bath, Car, Ruler, Check } from 'lucide-react'

export function DetailsStep() {
  const { formData, setFormData } = useWizard()

  const {
    register,
    formState: { errors },
    setValue,
    watch
  } = useForm<DetailsFormData>({
    resolver: zodResolver(detailsSchema),
    defaultValues: {
      price: formData.price || 0,
      priceType: formData.priceType,
      agencyFee: formData.agencyFee,
      cautionFee: formData.cautionFee,
      serviceCharge: formData.serviceCharge,
      bedrooms: formData.bedrooms,
      bathrooms: formData.bathrooms,
      toilets: formData.toilets,
      parkingSpaces: formData.parkingSpaces,
      squareMeters: formData.squareMeters,
      features: formData.features,
      documents: formData.documents
    },
    mode: 'onChange'
  })

  const priceValue = watch('price')

  const handleFieldChange = (field: keyof DetailsFormData, value: any) => {
    setValue(field, value, { shouldValidate: true })
    setFormData({ [field]: value })
  }

  const handleNumberChange = (field: keyof DetailsFormData, value: string) => {
    const numValue = value === '' ? 0 : parseFloat(value)
    handleFieldChange(field, numValue)
  }

  const toggleFeature = (featureId: string) => {
    const newFeatures = formData.features.includes(featureId)
      ? formData.features.filter((f) => f !== featureId)
      : [...formData.features, featureId]
    handleFieldChange('features', newFeatures)
  }

  const toggleDocument = (docId: string) => {
    const newDocs = formData.documents.includes(docId)
      ? formData.documents.filter((d) => d !== docId)
      : [...formData.documents, docId]
    handleFieldChange('documents', newDocs)
  }

  // Group features by category
  const featuresByCategory = PROPERTY_FEATURES.reduce((acc, feature) => {
    if (!acc[feature.category]) {
      acc[feature.category] = []
    }
    acc[feature.category].push(feature)
    return acc
  }, {} as Record<string, typeof PROPERTY_FEATURES>)

  const categoryLabels: Record<string, string> = {
    basic: 'Basic Features',
    utilities: 'Utilities',
    security: 'Security',
    parking: 'Parking',
    outdoor: 'Outdoor',
    indoor: 'Indoor',
    other: 'Other'
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Property Details</h2>
        <p className="text-sm text-gray-500 mt-1">
          Set the price and specify property features
        </p>
      </div>

      {/* Pricing Section */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-gray-900">Pricing</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Price */}
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
              Price (Naira) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                ₦
              </span>
              <input
                type="number"
                id="price"
                {...register('price', { valueAsNumber: true })}
                onChange={(e) => handleNumberChange('price', e.target.value)}
                placeholder="0"
                min="0"
                className={cn(
                  'w-full pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                  errors.price ? 'border-red-300' : 'border-gray-300'
                )}
              />
            </div>
            {priceValue > 0 && (
              <p className="mt-1 text-sm text-gray-600">
                {formatNaira(priceValue)}
                {formData.listingType === 'rent' && (
                  <span className="text-gray-400"> / {formData.priceType}</span>
                )}
              </p>
            )}
            {errors.price && (
              <p className="mt-2 text-sm text-red-500">{errors.price.message}</p>
            )}
          </div>

          {/* Price Type (for rent) */}
          {formData.listingType === 'rent' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Payment Period
              </label>
              <div className="flex gap-3">
                {[
                  { value: 'annual', label: 'Per Year' },
                  { value: 'monthly', label: 'Per Month' }
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleFieldChange('priceType', option.value)}
                    className={cn(
                      'flex-1 py-3 rounded-xl border-2 font-medium transition-colors',
                      formData.priceType === option.value
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Additional fees (for rent) */}
        {formData.listingType === 'rent' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="agencyFee" className="block text-sm font-medium text-gray-700 mb-2">
                Agency Fee (%)
              </label>
              <input
                type="number"
                id="agencyFee"
                {...register('agencyFee', { valueAsNumber: true })}
                onChange={(e) => handleNumberChange('agencyFee', e.target.value)}
                min="0"
                max="100"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="cautionFee" className="block text-sm font-medium text-gray-700 mb-2">
                Caution Fee (₦)
              </label>
              <input
                type="number"
                id="cautionFee"
                {...register('cautionFee', { valueAsNumber: true })}
                onChange={(e) => handleNumberChange('cautionFee', e.target.value)}
                min="0"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="serviceCharge" className="block text-sm font-medium text-gray-700 mb-2">
                Service Charge (₦)
              </label>
              <input
                type="number"
                id="serviceCharge"
                {...register('serviceCharge', { valueAsNumber: true })}
                onChange={(e) => handleNumberChange('serviceCharge', e.target.value)}
                min="0"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Property Specifications */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-gray-900">Specifications</h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Bedrooms */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Bed className="h-4 w-4 inline-block mr-1" />
              Bedrooms
            </label>
            <select
              {...register('bedrooms', { valueAsNumber: true })}
              onChange={(e) => handleNumberChange('bedrooms', e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <option key={num} value={num}>
                  {num === 0 ? 'Studio' : num}
                </option>
              ))}
            </select>
          </div>

          {/* Bathrooms */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Bath className="h-4 w-4 inline-block mr-1" />
              Bathrooms
            </label>
            <select
              {...register('bathrooms', { valueAsNumber: true })}
              onChange={(e) => handleNumberChange('bathrooms', e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          {/* Toilets */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Toilets
            </label>
            <select
              {...register('toilets', { valueAsNumber: true })}
              onChange={(e) => handleNumberChange('toilets', e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          {/* Parking */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Car className="h-4 w-4 inline-block mr-1" />
              Parking
            </label>
            <select
              {...register('parkingSpaces', { valueAsNumber: true })}
              onChange={(e) => handleNumberChange('parkingSpaces', e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Square meters */}
        <div className="max-w-xs">
          <label htmlFor="squareMeters" className="block text-sm font-medium text-gray-700 mb-2">
            <Ruler className="h-4 w-4 inline-block mr-1" />
            Size (sqm)
          </label>
          <input
            type="number"
            id="squareMeters"
            {...register('squareMeters', { valueAsNumber: true })}
            onChange={(e) => handleNumberChange('squareMeters', e.target.value)}
            min="0"
            placeholder="Optional"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Features */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-gray-900">Features & Amenities</h3>

        {Object.entries(featuresByCategory).map(([category, features]) => (
          <div key={category}>
            <h4 className="text-sm font-medium text-gray-600 mb-3">
              {categoryLabels[category] || category}
            </h4>
            <div className="flex flex-wrap gap-2">
              {features.map((feature) => {
                const isSelected = formData.features.includes(feature.id)
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => toggleFeature(feature.id)}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-colors',
                      isSelected
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    )}
                  >
                    {isSelected && <Check className="h-4 w-4" />}
                    {feature.label}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Documents (for sale) */}
      {formData.listingType === 'sale' && (
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Available Documents</h3>
          <p className="text-sm text-gray-500">Select all documents available for this property</p>

          <div className="flex flex-wrap gap-2">
            {DOCUMENT_TYPES.map((doc) => {
              const isSelected = formData.documents.includes(doc.id)
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => toggleDocument(doc.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-colors',
                    isSelected
                      ? 'border-green-600 bg-green-50 text-green-700'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  )}
                >
                  {isSelected && <Check className="h-4 w-4" />}
                  {doc.label}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
