'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import { searchSuggestions, clearSuggestions, setLocation, setQuery } from '@/store/slices/search.slice'
import { RootState, AppDispatch } from '@/store'
import { Search, MapPin, X, ChevronRight, Sparkles, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { debounce } from '@/lib/utils'

interface SearchAutocompleteProps {
  placeholder?: string
  className?: string
  onSearch?: (query: string) => void
  size?: 'sm' | 'md' | 'lg'
  showButton?: boolean
  variant?: 'default' | 'hero' | 'glass'
}

// Popular locations for quick selection
const POPULAR_LOCATIONS = [
  { state: 'Lagos', area: 'Lekki', label: 'Lekki' },
  { state: 'Lagos', area: 'Victoria Island', label: 'VI' },
  { state: 'Lagos', area: 'Ikoyi', label: 'Ikoyi' },
  { state: 'Abuja', area: 'Maitama', label: 'Maitama' },
]

export function SearchAutocomplete({
  placeholder = 'Search by location, area, or landmark...',
  className,
  onSearch,
  size = 'md',
  showButton = true,
  variant = 'default'
}: SearchAutocompleteProps) {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()
  const { suggestions, filters } = useSelector((state: RootState) => state.search)

  const [inputValue, setInputValue] = useState('')
  const [mounted, setMounted] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    setMounted(true)
    setInputValue(filters.query)
  }, [])

  useEffect(() => {
    if (mounted) {
      setInputValue(filters.query)
    }
  }, [filters.query, mounted])

  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const debouncedSearch = useCallback(
    debounce((value: string) => {
      dispatch(searchSuggestions(value))
    }, 300),
    [dispatch]
  )

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    dispatch(setQuery(value))
    debouncedSearch(value)
    setIsOpen(true)
    setHighlightedIndex(-1)
  }

  const handleSuggestionClick = (suggestion: { state: string; area?: string; displayText?: string }) => {
    if (!suggestion.area) {
      dispatch(setLocation({ state: suggestion.state, area: '' }))
      setInputValue(suggestion.state)
    } else {
      dispatch(setLocation({ state: suggestion.state, area: suggestion.area }))
      setInputValue(suggestion.displayText || `${suggestion.area}, ${suggestion.state}`)
    }
    dispatch(setQuery(suggestion.displayText || suggestion.area || suggestion.state))
    setIsOpen(false)
    dispatch(clearSuggestions())

    const params = new URLSearchParams()
    params.set('state', suggestion.state)
    if (suggestion.area) {
      params.set('area', suggestion.area)
    }
    router.push(`/search?${params.toString()}`)
  }

  const handleSearch = () => {
    if (inputValue.trim()) {
      if (onSearch) {
        onSearch(inputValue)
      } else {
        router.push(`/search?q=${encodeURIComponent(inputValue)}`)
      }
    }
    setIsOpen(false)
    dispatch(clearSuggestions())
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || suggestions.length === 0) {
      if (e.key === 'Enter') {
        handleSearch()
      }
      return
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setHighlightedIndex((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : 0
        )
        break
      case 'ArrowUp':
        e.preventDefault()
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : suggestions.length - 1
        )
        break
      case 'Enter':
        e.preventDefault()
        if (highlightedIndex >= 0) {
          handleSuggestionClick(suggestions[highlightedIndex])
        } else {
          handleSearch()
        }
        break
      case 'Escape':
        setIsOpen(false)
        dispatch(clearSuggestions())
        break
    }
  }

  const handleClear = () => {
    setInputValue('')
    dispatch(setQuery(''))
    dispatch(clearSuggestions())
    inputRef.current?.focus()
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
        setIsFocused(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const sizeClasses = {
    sm: 'py-2.5 text-sm',
    md: 'py-3.5 text-base',
    lg: 'py-4.5 text-lg'
  }

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  }

  const containerStyles = {
    default: cn(
      'bg-white border-2 rounded-2xl transition-all duration-300',
      isFocused
        ? 'border-blue-500 shadow-lg shadow-blue-500/10'
        : 'border-gray-200 hover:border-gray-300'
    ),
    hero: cn(
      'bg-white/95 backdrop-blur-xl border-2 rounded-2xl shadow-2xl shadow-black/5 transition-all duration-300',
      isFocused
        ? 'border-blue-500 shadow-xl shadow-blue-500/15'
        : 'border-white/50 hover:border-gray-200'
    ),
    glass: cn(
      'glass-strong rounded-2xl transition-all duration-300',
      isFocused
        ? 'border-blue-500/50 shadow-lg shadow-blue-500/10'
        : 'hover:border-gray-300/50'
    )
  }

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      {/* Main Search Container */}
      <div className={containerStyles[variant]}>
        <div className="flex items-center">
          {/* Search Icon with Animation */}
          <div className={cn(
            'ml-4 p-2 rounded-xl transition-all duration-300',
            isFocused ? 'bg-blue-50 text-blue-600' : 'text-gray-400'
          )}>
            <Search className={iconSizes[size]} />
          </div>

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              setIsFocused(true)
              if (inputValue.length >= 2) setIsOpen(true)
            }}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className={cn(
              'flex-1 px-3 border-0 focus:outline-none focus:ring-0 bg-transparent text-gray-900 placeholder:text-gray-400',
              sizeClasses[size]
            )}
          />

          {/* Clear Button */}
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="p-2 mr-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all duration-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {/* Search Button */}
          {showButton && (
            <button
              type="button"
              onClick={handleSearch}
              className={cn(
                'flex items-center gap-2 px-6 m-1.5 font-semibold rounded-xl transition-all duration-300',
                'bg-gradient-to-r from-blue-600 to-blue-700 text-white',
                'hover:from-blue-700 hover:to-blue-800 hover:shadow-lg hover:shadow-blue-500/25',
                'active:scale-[0.98]',
                sizeClasses[size]
              )}
            >
              <Search className={iconSizes[size]} />
              <span className="hidden sm:inline">Search</span>
            </button>
          )}
        </div>

        {/* Quick Location Tags - Visible when focused and no input */}
        {isFocused && !inputValue && variant === 'hero' && (
          <div className="px-4 pb-3 pt-1 border-t border-gray-100/50">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Popular:
              </span>
              {POPULAR_LOCATIONS.map((loc) => (
                <button
                  key={`${loc.state}-${loc.area}`}
                  type="button"
                  onClick={() => handleSuggestionClick(loc)}
                  className="px-3 py-1 text-xs font-medium bg-gray-100 hover:bg-blue-50 hover:text-blue-700 text-gray-600 rounded-full transition-all duration-200"
                >
                  {loc.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute z-50 left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl shadow-black/10 border border-gray-100 max-h-80 overflow-y-auto overflow-x-hidden">
          {/* Header */}
          <div className="px-4 py-2 border-b border-gray-100">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              Suggestions
            </span>
          </div>

          {/* Suggestions List */}
          <div className="py-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={`${suggestion.state}-${suggestion.area || 'state'}-${index}`}
                type="button"
                onClick={() => handleSuggestionClick(suggestion)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-200',
                  highlightedIndex === index
                    ? 'bg-blue-50 border-l-4 border-blue-500'
                    : 'hover:bg-gray-50 border-l-4 border-transparent'
                )}
              >
                {/* Icon */}
                <div className={cn(
                  'p-2 rounded-xl transition-colors',
                  highlightedIndex === index ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
                )}>
                  <MapPin className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    'font-medium truncate transition-colors',
                    highlightedIndex === index ? 'text-blue-900' : 'text-gray-900'
                  )}>
                    {suggestion.displayText}
                  </p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <span className={cn(
                      'px-1.5 py-0.5 rounded text-[10px] font-medium uppercase',
                      suggestion.type === 'state'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-blue-100 text-blue-700'
                    )}>
                      {suggestion.type === 'state' ? 'State' : 'Area'}
                    </span>
                    {suggestion.type === 'area' && (
                      <span className="text-gray-400">in {suggestion.state}</span>
                    )}
                  </p>
                </div>

                {/* Arrow */}
                <ChevronRight className={cn(
                  'h-4 w-4 transition-all duration-200',
                  highlightedIndex === index
                    ? 'text-blue-500 translate-x-1'
                    : 'text-gray-300'
                )} />
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 border-t border-gray-100 bg-gray-50/50">
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Press Enter to search or use arrow keys to navigate
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
