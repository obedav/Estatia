import Link from 'next/link'
import { Bot } from 'lucide-react'
import { RegisterForm } from '@/components/forms/RegisterForm'

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link href="/" className="flex items-center justify-center">
            <Bot className="h-12 w-12 text-blue-600" />
            <span className="ml-2 text-2xl font-bold text-gray-900">Estatia</span>
          </Link>
        </div>

        {/* Register Form */}
        <RegisterForm />
      </div>
    </div>
  )
}