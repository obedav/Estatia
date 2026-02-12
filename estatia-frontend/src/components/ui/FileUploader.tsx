'use client'

import { useCallback, useState } from 'react'
import { Upload, X, FileText, AlertCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatFileSize } from '@/lib/validations/verification'

interface FileUploaderProps {
  onFileSelect: (files: File[]) => void
  onFileRemove?: (file: File) => void
  accept?: string
  maxSize?: number // in bytes
  maxFiles?: number
  multiple?: boolean
  disabled?: boolean
  error?: string
  selectedFiles?: File[]
  uploadProgress?: Record<string, number>
  className?: string
  label?: string
  hint?: string
}

export function FileUploader({
  onFileSelect,
  onFileRemove,
  accept = 'image/jpeg,image/png,application/pdf',
  maxSize = 5 * 1024 * 1024, // 5MB default
  maxFiles = 1,
  multiple = false,
  disabled = false,
  error,
  selectedFiles = [],
  uploadProgress = {},
  className,
  label = 'Upload files',
  hint = 'Drag and drop or click to upload'
}: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [fileErrors, setFileErrors] = useState<string[]>([])

  const validateFile = useCallback(
    (file: File): string | null => {
      // Check file type
      const acceptedTypes = accept.split(',').map((t) => t.trim())
      const isValidType = acceptedTypes.some((type) => {
        if (type.startsWith('.')) {
          return file.name.toLowerCase().endsWith(type.toLowerCase())
        }
        if (type.includes('*')) {
          const [mainType] = type.split('/')
          return file.type.startsWith(mainType)
        }
        return file.type === type
      })

      if (!isValidType) {
        return `${file.name}: Invalid file type`
      }

      // Check file size
      if (file.size > maxSize) {
        return `${file.name}: File size exceeds ${formatFileSize(maxSize)}`
      }

      return null
    },
    [accept, maxSize]
  )

  const handleFiles = useCallback(
    (files: FileList | File[]) => {
      const fileArray = Array.from(files)
      const errors: string[] = []
      const validFiles: File[] = []

      // Check if adding files would exceed max
      if (selectedFiles.length + fileArray.length > maxFiles) {
        errors.push(`Maximum ${maxFiles} file${maxFiles > 1 ? 's' : ''} allowed`)
        // Only take files up to the limit
        const remainingSlots = maxFiles - selectedFiles.length
        fileArray.splice(remainingSlots)
      }

      fileArray.forEach((file) => {
        const error = validateFile(file)
        if (error) {
          errors.push(error)
        } else {
          validFiles.push(file)
        }
      })

      setFileErrors(errors)

      if (validFiles.length > 0) {
        onFileSelect(validFiles)
      }
    },
    [maxFiles, onFileSelect, selectedFiles.length, validateFile]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      if (disabled) return

      const files = e.dataTransfer.files
      handleFiles(files)
    },
    [disabled, handleFiles]
  )

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      if (!disabled) {
        setIsDragging(true)
      }
    },
    [disabled]
  )

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files
      if (files) {
        handleFiles(files)
      }
      // Reset input value to allow selecting the same file again
      e.target.value = ''
    },
    [handleFiles]
  )

  const handleRemove = useCallback(
    (file: File) => {
      if (onFileRemove) {
        onFileRemove(file)
      }
    },
    [onFileRemove]
  )

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) {
      return URL.createObjectURL(file)
    }
    return null
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700">{label}</label>
      )}

      {/* Dropzone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          'relative border-2 border-dashed rounded-xl p-6 transition-colors',
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : error
            ? 'border-red-300 bg-red-50'
            : 'border-gray-300 hover:border-gray-400',
          disabled && 'opacity-50 cursor-not-allowed',
          !disabled && 'cursor-pointer'
        )}
      >
        <input
          type="file"
          accept={accept}
          multiple={multiple}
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
          <p className="text-sm text-gray-600">{hint}</p>
          <p className="text-xs text-gray-500 mt-1">
            {accept.includes('image') && 'JPG, PNG'}
            {accept.includes('pdf') && (accept.includes('image') ? ', PDF' : 'PDF')}
            {' - Max '}{formatFileSize(maxSize)}
          </p>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}

      {/* File errors */}
      {fileErrors.length > 0 && (
        <div className="space-y-1">
          {fileErrors.map((err, index) => (
            <div key={index} className="flex items-center gap-2 text-sm text-red-600">
              <AlertCircle className="h-4 w-4" />
              <span>{err}</span>
            </div>
          ))}
        </div>
      )}

      {/* Selected files */}
      {selectedFiles.length > 0 && (
        <div className="space-y-2">
          {selectedFiles.map((file, index) => {
            const imagePreview = getFileIcon(file)
            const progress = uploadProgress[file.name]

            return (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                {/* Preview or icon */}
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt={file.name}
                    className="h-10 w-10 object-cover rounded"
                  />
                ) : (
                  <div className="h-10 w-10 flex items-center justify-center bg-gray-200 rounded">
                    <FileText className="h-5 w-5 text-gray-500" />
                  </div>
                )}

                {/* File info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>

                  {/* Upload progress */}
                  {progress !== undefined && progress < 100 && (
                    <div className="mt-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </div>

                {/* Status/Remove */}
                {progress !== undefined && progress < 100 ? (
                  <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
                ) : (
                  <button
                    type="button"
                    onClick={() => handleRemove(file)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                    disabled={disabled}
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
