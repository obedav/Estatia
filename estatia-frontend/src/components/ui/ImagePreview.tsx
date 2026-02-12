'use client'

import { useState, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight, ZoomIn, GripVertical, Loader2, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PropertyImage } from '@/types/property-listing'

interface ImagePreviewProps {
  images: PropertyImage[]
  onRemove?: (id: string) => void
  onReorder?: (fromIndex: number, toIndex: number) => void
  maxImages?: number
  className?: string
  editable?: boolean
}

export function ImagePreview({
  images,
  onRemove,
  onReorder,
  maxImages = 20,
  className,
  editable = true
}: ImagePreviewProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
  }, [])

  const goToPrevious = useCallback(() => {
    setLightboxIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))
  }, [images.length])

  const goToNext = useCallback(() => {
    setLightboxIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))
  }, [images.length])

  const handleDragStart = useCallback((e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault()
    if (draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index)
    }
  }, [draggedIndex])

  const handleDragLeave = useCallback(() => {
    setDragOverIndex(null)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault()
    if (draggedIndex !== null && onReorder && draggedIndex !== index) {
      onReorder(draggedIndex, index)
    }
    setDraggedIndex(null)
    setDragOverIndex(null)
  }, [draggedIndex, onReorder])

  const handleDragEnd = useCallback(() => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }, [])

  if (images.length === 0) {
    return null
  }

  return (
    <>
      <div className={cn('space-y-4', className)}>
        {/* Image count indicator */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {images.length} of {maxImages} images
          </p>
          {editable && onReorder && (
            <p className="text-xs text-gray-500">Drag to reorder</p>
          )}
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={image.id}
              draggable={editable && !!onReorder}
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              className={cn(
                'relative group aspect-square rounded-lg overflow-hidden bg-gray-100 border-2 transition-all',
                dragOverIndex === index
                  ? 'border-blue-500 scale-105'
                  : 'border-transparent',
                draggedIndex === index && 'opacity-50',
                index === 0 && 'ring-2 ring-blue-500 ring-offset-2'
              )}
            >
              {/* Cover image badge */}
              {index === 0 && (
                <div className="absolute top-2 left-2 z-10 px-2 py-0.5 bg-blue-600 text-white text-xs font-medium rounded">
                  Cover
                </div>
              )}

              {/* Image preview */}
              {image.preview ? (
                <img
                  src={image.preview}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => openLightbox(index)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Loader2 className="h-8 w-8 text-gray-400 animate-spin" />
                </div>
              )}

              {/* Upload progress overlay */}
              {!image.uploaded && image.uploadProgress > 0 && image.uploadProgress < 100 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center">
                    <Loader2 className="h-6 w-6 text-white animate-spin mx-auto mb-1" />
                    <span className="text-white text-sm">{image.uploadProgress}%</span>
                  </div>
                </div>
              )}

              {/* Error overlay */}
              {image.error && (
                <div className="absolute inset-0 bg-red-500/80 flex items-center justify-center p-2">
                  <div className="text-center">
                    <AlertCircle className="h-6 w-6 text-white mx-auto mb-1" />
                    <span className="text-white text-xs">{image.error}</span>
                  </div>
                </div>
              )}

              {/* Hover overlay with actions */}
              {editable && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  {onReorder && (
                    <div className="p-2 bg-white/20 rounded cursor-grab">
                      <GripVertical className="h-5 w-5 text-white" />
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    className="p-2 bg-white/20 rounded hover:bg-white/30 transition-colors"
                  >
                    <ZoomIn className="h-5 w-5 text-white" />
                  </button>
                  {onRemove && (
                    <button
                      type="button"
                      onClick={() => onRemove(image.id)}
                      className="p-2 bg-red-500/80 rounded hover:bg-red-600 transition-colors"
                    >
                      <X className="h-5 w-5 text-white" />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white transition-colors"
            onClick={closeLightbox}
          >
            <X className="h-8 w-8" />
          </button>

          {/* Navigation */}
          {images.length > 1 && (
            <>
              <button
                className="absolute left-4 p-2 text-white/80 hover:text-white transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  goToPrevious()
                }}
              >
                <ChevronLeft className="h-10 w-10" />
              </button>
              <button
                className="absolute right-4 p-2 text-white/80 hover:text-white transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  goToNext()
                }}
              >
                <ChevronRight className="h-10 w-10" />
              </button>
            </>
          )}

          {/* Image */}
          <img
            src={images[lightboxIndex]?.preview}
            alt={`Image ${lightboxIndex + 1}`}
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Image counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/50 rounded-full text-white text-sm">
            {lightboxIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  )
}

// Simple image grid for display-only purposes
interface SimpleImageGridProps {
  images: string[]
  className?: string
}

export function SimpleImageGrid({ images, className }: SimpleImageGridProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  if (images.length === 0) {
    return null
  }

  return (
    <>
      <div className={cn('grid gap-2', className)}>
        {/* Main image */}
        <div
          className="aspect-video rounded-lg overflow-hidden cursor-pointer"
          onClick={() => {
            setLightboxIndex(0)
            setLightboxOpen(true)
          }}
        >
          <img
            src={images[0]}
            alt="Main"
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>

        {/* Thumbnail grid */}
        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {images.slice(1, 5).map((image, index) => (
              <div
                key={index}
                className="relative aspect-square rounded-lg overflow-hidden cursor-pointer"
                onClick={() => {
                  setLightboxIndex(index + 1)
                  setLightboxOpen(true)
                }}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 2}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
                {/* Show remaining count on last visible thumbnail */}
                {index === 3 && images.length > 5 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-semibold">
                      +{images.length - 5}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="h-8 w-8" />
          </button>

          {images.length > 1 && (
            <>
              <button
                className="absolute left-4 p-2 text-white/80 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))
                }}
              >
                <ChevronLeft className="h-10 w-10" />
              </button>
              <button
                className="absolute right-4 p-2 text-white/80 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))
                }}
              >
                <ChevronRight className="h-10 w-10" />
              </button>
            </>
          )}

          <img
            src={images[lightboxIndex]}
            alt={`Image ${lightboxIndex + 1}`}
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/50 rounded-full text-white text-sm">
            {lightboxIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  )
}
