'use client'

import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/navigation'
import { setListingType, openAdvancedModal } from '@/store/slices/search.slice'
import { SearchAutocomplete } from '@/components/search/SearchAutocomplete'
import { LISTING_TYPES } from '@/lib/data/nigeria'
import { Bot, SlidersHorizontal, ArrowRight, X } from 'lucide-react'
import type { AppDispatch } from '@/store'

const TABS = LISTING_TYPES.map((t) => ({
  id: t.id as 'rent' | 'sale' | 'shortlet',
  label: t.label,
}))

export function HeroSearchBar() {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'rent' | 'sale' | 'shortlet'>('rent')
  const [aiMode, setAiMode] = useState(false)
  const [aiQuery, setAiQuery] = useState('')
  const [aiResponse, setAiResponse] = useState<string | null>(null)
  const [aiLoading, setAiLoading] = useState(false)

  const handleTabChange = (tabId: 'rent' | 'sale' | 'shortlet') => {
    setActiveTab(tabId)
    dispatch(setListingType(tabId))
  }

  const handleAiSearch = async () => {
    if (!aiQuery.trim()) return
    setAiLoading(true)
    setAiResponse(null)

    try {
      const { chatApi } = await import('@/lib/api/chatApi')
      const result = await chatApi.sendMessage({
        message: aiQuery,
        conversationId: undefined,
      })
      setAiResponse(result.response || 'Let me search for that...')
      // Also navigate to search with the query
      router.push(`/search?q=${encodeURIComponent(aiQuery)}`)
    } catch {
      setAiResponse('I can help you find properties. Try searching by location, type, or budget.')
    } finally {
      setAiLoading(false)
    }
  }

  const handleAiKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAiSearch()
    }
    if (e.key === 'Escape') {
      setAiMode(false)
      setAiQuery('')
      setAiResponse(null)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Listing type"
        className="inline-flex bg-white/10 backdrop-blur-md rounded-t-2xl p-1 mb-0"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls="search-panel"
            onClick={() => handleTabChange(tab.id)}
            className={`px-6 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265] ${
              activeTab === tab.id
                ? 'bg-white text-[#1e2a4a] shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search Panel */}
      <div
        id="search-panel"
        role="tabpanel"
        className="bg-white rounded-2xl rounded-tl-none shadow-2xl shadow-black/20 p-2"
      >
        {aiMode ? (
          /* AI Search Mode */
          <div>
            <div className="flex items-center gap-2">
              <div className="ml-2 p-2 rounded-xl bg-[#1e2a4a]/10">
                <Bot className="w-5 h-5 text-[#1e2a4a]" />
              </div>
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                onKeyDown={handleAiKeyDown}
                placeholder="e.g. 3-bed flat in Lekki under 5 million per year..."
                autoFocus
                className="flex-1 px-3 py-3.5 text-gray-900 placeholder:text-gray-400 border-0 focus:outline-none focus:ring-0 bg-transparent text-base"
              />
              <button
                type="button"
                onClick={() => {
                  setAiMode(false)
                  setAiQuery('')
                  setAiResponse(null)
                }}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-colors"
                aria-label="Close AI search"
              >
                <X className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleAiSearch}
                disabled={aiLoading}
                className="flex items-center gap-2 px-5 py-3 m-0.5 font-semibold rounded-xl bg-gradient-to-r from-[#1e2a4a] to-[#2a3a5c] text-white hover:shadow-lg transition-all disabled:opacity-60"
              >
                {aiLoading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
                Ask
              </button>
            </div>

            {/* AI Response */}
            {aiResponse && (
              <div className="mx-2 mb-2 mt-1 p-3 bg-[#1e2a4a]/5 rounded-xl border border-[#1e2a4a]/10">
                <p className="text-sm text-gray-700">{aiResponse}</p>
              </div>
            )}
          </div>
        ) : (
          /* Standard Search Mode */
          <div>
            <div className="flex items-center gap-1">
              <div className="flex-1">
                <SearchAutocomplete
                  variant="hero"
                  size="lg"
                  placeholder="Search by location, area, or landmark..."
                  showButton={true}
                />
              </div>
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="flex items-center justify-between px-3 pb-2 pt-1">
          <button
            type="button"
            onClick={() => setAiMode(!aiMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265] ${
              aiMode
                ? 'bg-[#1e2a4a] text-white'
                : 'text-[#1e2a4a] hover:bg-[#1e2a4a]/5 border border-[#1e2a4a]/20'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            {aiMode ? 'Standard Search' : 'Ask AI'}
          </button>

          <button
            type="button"
            onClick={() => dispatch(openAdvancedModal())}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4a265]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            More Filters
          </button>
        </div>
      </div>
    </div>
  )
}
