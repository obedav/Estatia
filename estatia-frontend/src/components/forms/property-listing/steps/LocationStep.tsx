'use client'

import { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useWizard } from '../PropertyListingWizard'
import { locationSchema, LocationFormData } from '@/lib/validations/property-listing'
import { NIGERIAN_STATES, getAreasByState } from '@/lib/data/nigeria'
import { cn } from '@/lib/utils'
import { MapPin, Eye, EyeOff } from 'lucide-react'

export function LocationStep() {
  const { formData, setFormData } = useWizard()

  const {
    register,
    formState: { errors },
    setValue,
    watch
  } = useForm<LocationFormData>({
    resolver: zodResolver(locationSchema),
    defaultValues: {
      state: formData.state,
      area: formData.area,
      address: formData.address,
      landmark: formData.landmark,
      hideExactLocation: formData.hideExactLocation
    },
    mode: 'onChange'
  })

  const selectedState = watch('state')
  const hideLocation = watch('hideExactLocation')

  // Get areas for selected state
  const areas = useMemo(() => {
    if (!selectedState) return []
    return getAreasByState(selectedState)
  }, [selectedState])

  const handleStateChange = (value: string) => {
    setValue('state', value, { shouldValidate: true })
    setValue('area', '', { shouldValidate: true })
    setFormData({ state: value, area: '' })
  }

  const handleFieldChange = (field: keyof LocationFormData, value: string | boolean) => {
    setValue(field, value as any, { shouldValidate: true })
    setFormData({ [field]: value })
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Location</h2>
        <p className="text-sm text-gray-500 mt-1">
          Where is your property located?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* State */}
        <div>
          <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
            State <span className="text-red-500">*</span>
          </label>
          <select
            id="state"
            {...register('state')}
            onChange={(e) => handleStateChange(e.target.value)}
            className={cn(
              'w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white',
              errors.state ? 'border-red-300' : 'border-gray-300'
            )}
          >
            <option value="">Select a state</option>
            {NIGERIAN_STATES.map((state) => (
              <option key={state.code} value={state.name}>
                {state.name}
              </option>
            ))}
          </select>
          {errors.state && (
            <p className="mt-2 text-sm text-red-500">{errors.state.message}</p>
          )}
        </div>

        {/* Area */}
        <div>
          <label htmlFor="area" className="block text-sm font-medium text-gray-700 mb-2">
            Area <span className="text-red-500">*</span>
          </label>
          <select
            id="area"
            {...register('area')}
            onChange={(e) => handleFieldChange('area', e.target.value)}
            disabled={!selectedState}
            className={cn(
              'w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white',
              errors.area ? 'border-red-300' : 'border-gray-300',
              !selectedState && 'bg-gray-50 cursor-not-allowed'
            )}
          >
            <option value="">
              {selectedState ? 'Select an area' : 'Select a state first'}
            </option>
            {areas.map((area) => (
              <option key={area.name} value={area.name}>
                {area.name}
                {area.popular && ' (Popular)'}
              </option>
            ))}
          </select>
          {errors.area && (
            <p className="mt-2 text-sm text-red-500">{errors.area.message}</p>
          )}
        </div>
      </div>

      {/* Address */}
      <div>
        <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
          Street Address <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            id="address"
            {...register('address')}
            onChange={(e) => handleFieldChange('address', e.target.value)}
            placeholder="e.g., 15 Admiralty Way"
            className={cn(
              'w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
              errors.address ? 'border-red-300' : 'border-gray-300'
            )}
          />
        </div>
        {errors.address && (
          <p className="mt-2 text-sm text-red-500">{errors.address.message}</p>
        )}
      </div>

      {/* Landmark */}
      <div>
        <label htmlFor="landmark" className="block text-sm font-medium text-gray-700 mb-2">
          Nearest Landmark <span className="text-gray-400">(Optional)</span>
        </label>
        <input
          type="text"
          id="landmark"
          {...register('landmark')}
          onChange={(e) => handleFieldChange('landmark', e.target.value)}
          placeholder="e.g., Close to Lekki Phase 1 Mall"
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        <p className="mt-1 text-xs text-gray-500">
          Helps potential clients find the property easily
        </p>
      </div>

      {/* Hide exact location toggle */}
      <div className="p-4 bg-gray-50 rounded-xl">
        <div className="flex items-start gap-4">
          <button
            type="button"
            onClick={() => handleFieldChange('hideExactLocation', !hideLocation)}
            className={cn(
              'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors',
              hideLocation ? 'bg-blue-600' : 'bg-gray-200'
            )}
          >
            <span
              className={cn(
                'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition',
                hideLocation ? 'translate-x-5' : 'translate-x-0'
              )}
            />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              {hideLocation ? (
                <EyeOff className="h-4 w-4 text-blue-600" />
              ) : (
                <Eye className="h-4 w-4 text-gray-500" />
              )}
              <span className="text-sm font-medium text-gray-900">
                Hide exact location
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              {hideLocation
                ? 'Only the area will be shown. Clients will need to contact you for the exact address.'
                : 'Your full address will be visible to all users.'}
            </p>
          </div>
        </div>
      </div>

      {/* Location preview */}
      {selectedState && formData.area && (
        <div className="p-4 bg-blue-50 rounded-xl">
          <h4 className="text-sm font-medium text-blue-900 mb-2">Location Preview</h4>
          <p className="text-sm text-blue-700">
            {hideLocation ? (
              <>
                {formData.area}, {selectedState}
                <span className="text-blue-500 ml-2">(Exact address hidden)</span>
              </>
            ) : (
              <>
                {formData.address && `${formData.address}, `}
                {formData.area}, {selectedState}
              </>
            )}
          </p>
          {formData.landmark && (
            <p className="text-xs text-blue-600 mt-1">Near {formData.landmark}</p>
          )}
        </div>
      )}
    </div>
  )
}
