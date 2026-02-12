'use client'

import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { useWizard } from '../PropertyListingWizard'
import { addImage, removeImage, reorderImages } from '@/store/slices/property-listing.slice'
import { FileUploader } from '@/components/ui/FileUploader'
import { ImagePreview } from '@/components/ui/ImagePreview'
import { PropertyImage } from '@/types/property-listing'
import { cn } from '@/lib/utils'
import { Video, Link, AlertCircle } from 'lucide-react'

export function MediaUploadStep() {
  const dispatch = useDispatch()
  const { formData, setFormData } = useWizard()

  const handleFilesSelect = useCallback((files: File[]) => {
    files.forEach((file) => {
      const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      const preview = URL.createObjectURL(file)

      const newImage: PropertyImage = {
        id,
        file,
        preview,
        uploaded: false,
        uploadProgress: 0,
        error: null
      }

      dispatch(addImage(newImage))
    })
  }, [dispatch])

  const handleRemoveImage = useCallback((id: string) => {
    dispatch(removeImage(id))
  }, [dispatch])

  const handleReorderImages = useCallback((fromIndex: number, toIndex: number) => {
    dispatch(reorderImages({ fromIndex, toIndex }))
  }, [dispatch])

  const handleVideoUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ videoUrl: e.target.value })
  }

  const handleVirtualTourChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ virtualTourUrl: e.target.value })
  }

  const isValidUrl = (url: string): boolean => {
    if (!url) return true
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Media</h2>
        <p className="text-sm text-gray-500 mt-1">
          Add photos and videos of your property
        </p>
      </div>

      {/* Photos Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Property Photos</h3>
            <p className="text-sm text-gray-500">
              Upload up to 20 high-quality photos. The first image will be the cover.
            </p>
          </div>
        </div>

        {/* Guidelines */}
        <div className="p-4 bg-blue-50 rounded-xl">
          <h4 className="text-sm font-medium text-blue-900 mb-2">Photo Guidelines</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>- Use well-lit, clear photos</li>
            <li>- Include all rooms and exterior views</li>
            <li>- Minimum resolution: 800x600 pixels</li>
            <li>- Avoid photos with watermarks or personal information</li>
          </ul>
        </div>

        {/* File Uploader */}
        <FileUploader
          onFileSelect={handleFilesSelect}
          accept="image/jpeg,image/png"
          maxSize={10 * 1024 * 1024} // 10MB for images
          maxFiles={20}
          multiple
          label="Upload Photos"
          hint="Drag and drop photos here or click to browse"
          selectedFiles={[]}
          disabled={formData.images.length >= 20}
          error={
            formData.images.length >= 20
              ? 'Maximum 20 images reached'
              : undefined
          }
        />

        {/* Image Preview Grid */}
        {formData.images.length > 0 && (
          <ImagePreview
            images={formData.images}
            onRemove={handleRemoveImage}
            onReorder={handleReorderImages}
            maxImages={20}
            editable
          />
        )}

        {/* Minimum images warning */}
        {formData.images.length === 0 && (
          <div className="flex items-center gap-2 p-4 bg-yellow-50 rounded-xl">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <p className="text-sm text-yellow-700">
              Please upload at least 1 photo of your property
            </p>
          </div>
        )}
      </div>

      {/* Video Section */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium text-gray-900">Video Tour (Optional)</h3>
          <p className="text-sm text-gray-500">
            Add a video tour link from YouTube or Vimeo
          </p>
        </div>

        <div className="relative">
          <Video className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="url"
            value={formData.videoUrl}
            onChange={handleVideoUrlChange}
            placeholder="https://youtube.com/watch?v=..."
            className={cn(
              'w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
              formData.videoUrl && !isValidUrl(formData.videoUrl)
                ? 'border-red-300'
                : 'border-gray-300'
            )}
          />
        </div>
        {formData.videoUrl && !isValidUrl(formData.videoUrl) && (
          <p className="text-sm text-red-500">Please enter a valid URL</p>
        )}

        {/* Video preview */}
        {formData.videoUrl && isValidUrl(formData.videoUrl) && (
          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-600 mb-2">Video link added:</p>
            <a
              href={formData.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline break-all"
            >
              {formData.videoUrl}
            </a>
          </div>
        )}
      </div>

      {/* Virtual Tour Section */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium text-gray-900">Virtual Tour (Optional)</h3>
          <p className="text-sm text-gray-500">
            Add a 360° virtual tour link (Matterport, etc.)
          </p>
        </div>

        <div className="relative">
          <Link className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="url"
            value={formData.virtualTourUrl}
            onChange={handleVirtualTourChange}
            placeholder="https://my.matterport.com/..."
            className={cn(
              'w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
              formData.virtualTourUrl && !isValidUrl(formData.virtualTourUrl)
                ? 'border-red-300'
                : 'border-gray-300'
            )}
          />
        </div>
        {formData.virtualTourUrl && !isValidUrl(formData.virtualTourUrl) && (
          <p className="text-sm text-red-500">Please enter a valid URL</p>
        )}

        {/* Virtual tour preview */}
        {formData.virtualTourUrl && isValidUrl(formData.virtualTourUrl) && (
          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-600 mb-2">Virtual tour link added:</p>
            <a
              href={formData.virtualTourUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline break-all"
            >
              {formData.virtualTourUrl}
            </a>
          </div>
        )}
      </div>

      {/* Media summary */}
      <div className="p-4 bg-gray-50 rounded-xl">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Media Summary</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>
            Photos: {formData.images.length}{' '}
            {formData.images.length === 1 ? 'image' : 'images'}
          </li>
          <li>
            Video: {formData.videoUrl ? 'Added' : 'Not added'}
          </li>
          <li>
            Virtual Tour: {formData.virtualTourUrl ? 'Added' : 'Not added'}
          </li>
        </ul>
      </div>
    </div>
  )
}
