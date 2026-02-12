'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useWizard } from '../PropertyListingWizard'
import { basicInfoSchema, BasicInfoFormData } from '@/lib/validations/property-listing'
import { PROPERTY_TYPES, LISTING_TYPES } from '@/lib/data/nigeria'
import { cn } from '@/lib/utils'
import { Building2, Home, Store, Warehouse, MapIcon, Briefcase } from 'lucide-react'

const getPropertyIcon = (iconName: string) => {
  switch (iconName) {
    case 'building':
      return Building2
    case 'home':
      return Home
    case 'store':
      return Store
    case 'warehouse':
      return Warehouse
    case 'map':
      return MapIcon
    case 'briefcase':
      return Briefcase
    default:
      return Home
  }
}

export function BasicInfoStep() {
  const { formData, setFormData } = useWizard()

  const {
    register,
    formState: { errors },
    setValue,
    watch
  } = useForm<BasicInfoFormData>({
    resolver: zodResolver(basicInfoSchema),
    defaultValues: {
      title: formData.title,
      description: formData.description,
      listingType: formData.listingType,
      propertyType: formData.propertyType
    },
    mode: 'onChange'
  })

  const selectedListingType = watch('listingType')
  const selectedPropertyType = watch('propertyType')

  const handleFieldChange = (field: keyof BasicInfoFormData, value: string) => {
    setValue(field, value as any, { shouldValidate: true })
    setFormData({ [field]: value })
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
        <p className="text-sm text-gray-500 mt-1">
          Tell us about your property listing
        </p>
      </div>

      {/* Listing Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Listing Type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3">
          {LISTING_TYPES.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => handleFieldChange('listingType', type.id)}
              className={cn(
                'p-4 rounded-xl border-2 text-center transition-all',
                selectedListingType === type.id
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              )}
            >
              <span className="font-medium">{type.label}</span>
            </button>
          ))}
        </div>
        {errors.listingType && (
          <p className="mt-2 text-sm text-red-500">{errors.listingType.message}</p>
        )}
      </div>

      {/* Property Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Property Type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {PROPERTY_TYPES.map((type) => {
            const Icon = getPropertyIcon(type.icon)
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => handleFieldChange('propertyType', type.id)}
                className={cn(
                  'p-3 rounded-xl border-2 text-left transition-all flex items-center gap-2',
                  selectedPropertyType === type.id
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                )}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm font-medium truncate">{type.label}</span>
              </button>
            )
          })}
        </div>
        {errors.propertyType && (
          <p className="mt-2 text-sm text-red-500">{errors.propertyType.message}</p>
        )}
      </div>

      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          Property Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          {...register('title')}
          onChange={(e) => handleFieldChange('title', e.target.value)}
          placeholder="e.g., Luxury 3 Bedroom Flat in Lekki Phase 1"
          className={cn(
            'w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
            errors.title ? 'border-red-300' : 'border-gray-300'
          )}
        />
        <div className="mt-1 flex justify-between">
          {errors.title ? (
            <p className="text-sm text-red-500">{errors.title.message}</p>
          ) : (
            <p className="text-xs text-gray-500">
              A clear, descriptive title helps attract potential clients
            </p>
          )}
          <span className="text-xs text-gray-400">
            {formData.title.length}/100
          </span>
        </div>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="description"
          {...register('description')}
          onChange={(e) => handleFieldChange('description', e.target.value)}
          rows={6}
          placeholder="Describe your property in detail. Include information about the rooms, condition, nearby amenities, and any special features..."
          className={cn(
            'w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none',
            errors.description ? 'border-red-300' : 'border-gray-300'
          )}
        />
        <div className="mt-1 flex justify-between">
          {errors.description ? (
            <p className="text-sm text-red-500">{errors.description.message}</p>
          ) : (
            <p className="text-xs text-gray-500">
              Minimum 50 characters. A detailed description increases inquiries.
            </p>
          )}
          <span className="text-xs text-gray-400">
            {formData.description.length}/2000
          </span>
        </div>
      </div>
    </div>
  )
}
