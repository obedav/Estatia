'use client'

import { useCallback, useState } from 'react'
import { Upload, X, FileText, AlertCircle, Loader2, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { validateDocument, formatFileSize } from '@/lib/validations/verification'
import { MAX_FILE_SIZE, ALLOWED_EXTENSIONS } from '@/types/verification'

interface DocumentUploaderProps {
  label: string
  description?: string
  required?: boolean
  accept?: string
  maxSize?: number
  value?: File | null
  onChange: (file: File | null) => void
  error?: string
  uploadProgress?: number
  isUploading?: boolean
  disabled?: boolean
}

export function DocumentUploader({
  label,
  description,
  required = false,
  accept = '.jpg,.jpeg,.png,.pdf',
  maxSize = MAX_FILE_SIZE,
  value,
  onChange,
  error,
  uploadProgress,
  isUploading = false,
  disabled = false
}: DocumentUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [fileError, setFileError] = useState<string | null>(null)

  const handleFile = useCallback((file: File) => {
    setFileError(null)

    const validation = validateDocument(file)
    if (!validation.valid) {
      setFileError(validation.error || 'Invalid file')
      return
    }

    onChange(file)
  }, [onChange])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    if (disabled) return

    const file = e.dataTransfer.files[0]
    if (file) {
      handleFile(file)
    }
  }, [disabled, handleFile])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    if (!disabled) {
      setIsDragging(true)
    }
  }, [disabled])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFile(file)
    }
    e.target.value = ''
  }, [handleFile])

  const handleRemove = useCallback(() => {
    onChange(null)
    setFileError(null)
  }, [onChange])

  const getFilePreview = (file: File) => {
    if (file.type.startsWith('image/')) {
      return URL.createObjectURL(file)
    }
    return null
  }

  const displayError = error || fileError

  return (
    <div className="space-y-2">
      {/* Label */}
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {description && (
        <p className="text-xs text-gray-500">{description}</p>
      )}

      {/* File display or upload area */}
      {value ? (
        <div className="relative p-4 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center gap-4">
            {/* Preview or icon */}
            {value.type.startsWith('image/') ? (
              <img
                src={getFilePreview(value) || ''}
                alt={value.name}
                className="h-16 w-16 object-cover rounded-lg"
              />
            ) : (
              <div className="h-16 w-16 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            )}

            {/* File info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{value.name}</p>
              <p className="text-xs text-gray-500">{formatFileSize(value.size)}</p>

              {/* Upload progress */}
              {isUploading && uploadProgress !== undefined && (
                <div className="mt-2">
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <p className="text-xs text-blue-600 mt-1">{uploadProgress}% uploaded</p>
                </div>
              )}

              {/* Success indicator */}
              {!isUploading && !displayError && (
                <div className="flex items-center gap-1 mt-1 text-green-600">
                  <Check className="h-4 w-4" />
                  <span className="text-xs">Ready to upload</span>
                </div>
              )}
            </div>

            {/* Remove button */}
            {!isUploading && !disabled && (
              <button
                type="button"
                onClick={handleRemove}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            )}

            {isUploading && (
              <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
            )}
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={cn(
            'relative border-2 border-dashed rounded-xl p-6 transition-colors cursor-pointer',
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : displayError
              ? 'border-red-300 bg-red-50'
              : 'border-gray-300 hover:border-gray-400',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          <input
            type="file"
            accept={accept}
            onChange={handleInputChange}
            disabled={disabled}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          />

          <div className="flex flex-col items-center text-center">
            <Upload
              className={cn(
                'h-10 w-10 mb-3',
                isDragging ? 'text-blue-500' : 'text-gray-400'
              )}
            />
            <p className="text-sm text-gray-600">
              Drag and drop or{' '}
              <span className="text-blue-600 font-medium">browse</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {ALLOWED_EXTENSIONS.join(', ').toUpperCase()} - Max {formatFileSize(maxSize)}
            </p>
          </div>
        </div>
      )}

      {/* Error message */}
      {displayError && (
        <div className="flex items-center gap-2 text-sm text-red-600">
          <AlertCircle className="h-4 w-4" />
          <span>{displayError}</span>
        </div>
      )}
    </div>
  )
}
