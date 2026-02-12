import Link from 'next/link'
import Image from 'next/image'
import { RegisterForm } from '@/components/forms/RegisterForm'

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center justify-center">
            <Image
              src="/images/logo-transparent.png"
              alt="Ancerlarins"
              width={100}
              height={147}
              className="h-20 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Register Form */}
        <RegisterForm />
      </div>
    </div>
  )
}