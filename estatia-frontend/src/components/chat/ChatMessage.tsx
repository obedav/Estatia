'use client'

import { Bot, User } from 'lucide-react'
import { ChatMessage as ChatMessageType } from '@/types'

interface ChatMessageProps {
  message: ChatMessageType
  primaryColor?: string
}

export function ChatMessage({ message, primaryColor = "#2563eb" }: ChatMessageProps) {
  const isBot = message.role === 'assistant'
  const isUser = message.role === 'user'

  return (
    <div className={`flex items-start space-x-2 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
        isBot ? 'bg-gray-100' : 'bg-blue-500'
      }`}>
        {isBot ? (
          <Bot className="w-4 h-4 text-gray-600" />
        ) : (
          <User className="w-4 h-4 text-white" />
        )}
      </div>

      {/* Message Bubble */}
      <div className={`rounded-lg px-3 py-2 max-w-xs ${
        isBot 
          ? 'bg-gray-100 text-gray-800' 
          : 'text-white'
      }`} style={isUser ? { backgroundColor: primaryColor } : {}}>
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        
        {/* Timestamp */}
        <p className={`text-xs mt-1 ${
          isBot ? 'text-gray-500' : 'text-white text-opacity-70'
        }`}>
          {new Date(message.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>
    </div>
  )
}