'use client'

import { useState, use, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { fetchReviewStats } from '@/store/slices/reviews.slice'
import { RootState, AppDispatch } from '@/store'
import { ReviewsList } from '@/components/reviews/ReviewsList'
import { StarRating } from '@/components/ui/StarRating'
import {
  Home,
  MapPin,
  Phone,
  MessageCircle,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
  Bed,
  Bath,
  Car,
  Maximize,
  Calendar,
  Eye,
  Flag,
  X,
  Check,
  Shield,
  Clock,
  AlertTriangle,
  Star
} from 'lucide-react'
import {
  SAMPLE_PROPERTIES,
  PROPERTY_FEATURES,
  formatNaira,
  formatFullNaira,
  generateWhatsAppLink,
  generateCallLink,
  type NigerianProperty
} from '@/lib/data/nigeria'

// Image Gallery Component
function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showFullscreen, setShowFullscreen] = useState(false)

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <>
      {/* Main Gallery */}
      <div className="relative bg-gray-100 rounded-2xl overflow-hidden">
        <div className="aspect-[16/9] md:aspect-[2/1] relative">
          <Image
            src={images[currentIndex]}
            alt={`${title} - Image ${currentIndex + 1}`}
            fill
            className="object-cover cursor-pointer"
            onClick={() => setShowFullscreen(true)}
            priority
          />

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            </>
          )}

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-4 py-2 rounded-full text-sm">
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 p-4 overflow-x-auto">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-colors ${
                  index === currentIndex ? 'border-blue-600' : 'border-transparent'
                }`}
              >
                <Image
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  width={80}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Modal */}
      {showFullscreen && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
          <button
            onClick={() => setShowFullscreen(false)}
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/20 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/20 rounded-full"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <Image
            src={images[currentIndex]}
            alt={`${title} - Image ${currentIndex + 1}`}
            fill
            className="object-contain"
          />

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/20 rounded-full"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  )
}

// Agent Card Component
function AgentCard({ property }: { property: NigerianProperty }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
      {/* Agent Info */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
          <span className="text-2xl font-bold text-blue-700">
            {property.agentName.charAt(0)}
          </span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900">{property.agentName}</h3>
            {property.isVerifiedAgent && (
              <BadgeCheck className="w-5 h-5 text-blue-600" />
            )}
          </div>
          {property.companyName && (
            <p className="text-gray-500 text-sm">{property.companyName}</p>
          )}
          {property.isVerifiedAgent && (
            <p className="text-blue-600 text-sm font-medium">Verified Agent</p>
          )}
        </div>
      </div>

      {/* Contact Buttons */}
      <div className="space-y-3">
        <a
          href={generateWhatsAppLink(property.agentPhone, property.title, typeof window !== 'undefined' ? window.location.href : '')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Contact via WhatsApp
        </a>

        <a
          href={generateCallLink(property.agentPhone)}
          className="flex items-center justify-center gap-2 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 rounded-xl font-semibold transition-colors"
        >
          <Phone className="w-5 h-5" />
          Call Agent
        </a>
      </div>

      {/* Inspection */}
      {property.inspectionAvailable && (
        <div className="mt-4 p-4 bg-blue-50 rounded-xl">
          <div className="flex items-center gap-2 text-blue-700">
            <Calendar className="w-5 h-5" />
            <span className="font-medium">Inspection Available</span>
          </div>
          <p className="text-blue-600 text-sm mt-1">
            Contact agent to schedule a viewing
          </p>
        </div>
      )}

      {/* Safety Tips */}
      <div className="mt-6 pt-6 border-t border-gray-100">
        <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
          <Shield className="w-4 h-4 text-gray-500" />
          Safety Tips
        </h4>
        <ul className="text-sm text-gray-600 space-y-2">
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <span>Never pay without physical inspection</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <span>Verify property documents before payment</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <span>Meet in safe, public locations</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const { stats } = useSelector((state: RootState) => state.reviews)
  const [saved, setSaved] = useState(false)
  const [showReportModal, setShowReportModal] = useState(false)

  // Find property
  const property = SAMPLE_PROPERTIES.find(p => p.id === id)

  // Fetch review stats
  useEffect(() => {
    if (id) {
      dispatch(fetchReviewStats({ targetType: 'property', targetId: id }))
    }
  }, [dispatch, id])

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Property Not Found</h1>
          <p className="text-gray-600 mb-4">The property you're looking for doesn't exist.</p>
          <Link
            href="/properties"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Browse all properties
          </Link>
        </div>
      </div>
    )
  }

  const featureLabels = PROPERTY_FEATURES.reduce((acc, f) => {
    acc[f.id] = f.label
    return acc
  }, {} as Record<string, string>)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <Link href="/" className="flex items-center">
                <Image
                  src="/images/logo-transparent.png"
                  alt="Ancerlarins"
                  width={80}
                  height={117}
                  className="h-12 w-auto object-contain"
                />
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSaved(!saved)}
                className={`p-2 rounded-full transition-colors ${
                  saved ? 'bg-red-100 text-red-600' : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: property.title,
                      url: window.location.href
                    })
                  }
                }}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <ImageGallery images={property.images} title={property.title} />

            {/* Property Header */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  property.listingType === 'rent' ? 'bg-blue-100 text-blue-700' :
                  property.listingType === 'sale' ? 'bg-blue-100 text-blue-700' :
                  'bg-purple-100 text-purple-700'
                }`}>
                  {property.listingType === 'rent' ? 'For Rent' :
                   property.listingType === 'sale' ? 'For Sale' : 'Short Let'}
                </span>
                {property.isVerifiedAgent && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700 flex items-center gap-1">
                    <BadgeCheck className="w-4 h-4" /> Verified Agent
                  </span>
                )}
                {property.isFeatured && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700">
                    Featured
                  </span>
                )}
              </div>

              {/* Title & Price */}
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                {property.title}
              </h1>

              <div className="flex items-center gap-2 text-gray-500 mb-4">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <span>{property.address}, {property.area}, {property.state}</span>
              </div>

              <div className="flex flex-wrap items-baseline gap-4 mb-6">
                <span className="text-3xl font-bold text-blue-600">
                  {formatNaira(property.price)}
                </span>
                <span className="text-gray-500">
                  {property.listingType === 'rent' ? 'per year' :
                   property.listingType === 'shortlet' ? 'per night' : ''}
                </span>
              </div>

              {/* Additional Fees */}
              {(property.agencyFee || property.cautionFee || property.serviceCharge) && (
                <div className="bg-gray-50 rounded-xl p-4 mb-6">
                  <h3 className="font-medium text-gray-900 mb-3">Additional Fees</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    {property.agencyFee && (
                      <div>
                        <span className="text-gray-500">Agency Fee</span>
                        <p className="font-medium text-gray-900">{property.agencyFee}%</p>
                      </div>
                    )}
                    {property.cautionFee && (
                      <div>
                        <span className="text-gray-500">Caution Fee</span>
                        <p className="font-medium text-gray-900">{formatNaira(property.cautionFee)}</p>
                      </div>
                    )}
                    {property.serviceCharge && (
                      <div>
                        <span className="text-gray-500">Service Charge</span>
                        <p className="font-medium text-gray-900">{formatNaira(property.serviceCharge)}/year</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Key Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {property.bedrooms > 0 && (
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <Bed className="w-6 h-6 text-gray-400" />
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{property.bedrooms}</p>
                      <p className="text-sm text-gray-500">Bedrooms</p>
                    </div>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <Bath className="w-6 h-6 text-gray-400" />
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{property.bathrooms}</p>
                      <p className="text-sm text-gray-500">Bathrooms</p>
                    </div>
                  </div>
                )}
                {property.parkingSpaces > 0 && (
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <Car className="w-6 h-6 text-gray-400" />
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{property.parkingSpaces}</p>
                      <p className="text-sm text-gray-500">Parking</p>
                    </div>
                  </div>
                )}
                {property.squareMeters && (
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <Maximize className="w-6 h-6 text-gray-400" />
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{property.squareMeters}</p>
                      <p className="text-sm text-gray-500">Sq. Meters</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Features */}
            {property.features.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Features & Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-gray-600">
                      <Check className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <span>{featureLabels[feature] || feature.replace(/-/g, ' ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Location */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Location</h2>
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">{property.address}</p>
                  <p className="text-gray-500">{property.area}, {property.state}</p>
                  {property.landmark && (
                    <p className="text-gray-500 text-sm mt-1">Landmark: {property.landmark}</p>
                  )}
                </div>
              </div>

              {property.hideExactLocation && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-yellow-800">Approximate Location</p>
                    <p className="text-yellow-700 text-sm">
                      Exact address will be shared after contacting the agent
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex flex-wrap gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  <span>{property.views.toLocaleString()} views</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Listed {new Date(property.createdAt).toLocaleDateString()}</span>
                </div>
                {stats && (
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{stats.averageRating.toFixed(1)} ({stats.totalReviews} reviews)</span>
                  </div>
                )}
                <button
                  onClick={() => setShowReportModal(true)}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700"
                >
                  <Flag className="w-4 h-4" />
                  <span>Report listing</span>
                </button>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Reviews & Ratings</h2>
              <ReviewsList targetType="property" targetId={id} />
            </div>
          </div>

          {/* Sidebar - Agent Card */}
          <div className="lg:col-span-1">
            <AgentCard property={property} />
          </div>
        </div>

        {/* Mobile CTA */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 lg:hidden z-30">
          <div className="flex gap-3">
            <a
              href={generateCallLink(property.agentPhone)}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold"
            >
              <Phone className="w-5 h-5" />
              Call
            </a>
            <a
              href={generateWhatsAppLink(property.agentPhone, property.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-[2] flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Report this listing</h3>
              <button onClick={() => setShowReportModal(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-gray-600 mb-4">Why are you reporting this property?</p>
            <div className="space-y-2">
              {['Fake or scam listing', 'Incorrect information', 'Property already rented/sold', 'Inappropriate content', 'Other'].map((reason) => (
                <button
                  key={reason}
                  onClick={() => {
                    alert('Report submitted. We will review this listing.')
                    setShowReportModal(false)
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg text-gray-700"
                >
                  {reason}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
