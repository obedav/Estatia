'use client'

import { Provider } from 'react-redux'
import { store } from '@/store'
import { ChatWidget } from './ChatWidget'

interface ChatWidgetProviderProps {
  agentName?: string
  greeting?: string
  primaryColor?: string
  position?: 'bottom-right' | 'bottom-left'
  showBranding?: boolean
}

export function ChatWidgetProvider(props: ChatWidgetProviderProps) {
  return (
    <Provider store={store}>
      <ChatWidget {...props} />
    </Provider>
  )
}