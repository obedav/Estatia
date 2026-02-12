'use client'

import { useState } from 'react'
import { Copy, Check, Eye, Code } from 'lucide-react'

interface EmbedConfig {
  agentName: string
  greeting: string
  primaryColor: string
  position: 'bottom-right' | 'bottom-left'
  showBranding: boolean
}

export function EmbedGenerator() {
  const [config, setConfig] = useState<EmbedConfig>({
    agentName: 'Real Estate Assistant',
    greeting: "Hello! I'm here to help you find your perfect property. How can I assist you today?",
    primaryColor: '#1e2a4a',
    position: 'bottom-right',
    showBranding: true
  })
  
  const [copied, setCopied] = useState(false)

  const generateEmbedCode = () => {
    const configJson = JSON.stringify(config, null, 2)
    
    return `<!-- Ancerlarins Chat Widget -->
<div id="ancerlarins-chat-widget"></div>
<script>
  window.ancerlarinsConfig = ${configJson};
</script>
<script src="${typeof window !== 'undefined' ? window.location.origin : 'https://your-domain.com'}/widget.js" async></script>
<!-- End Ancerlarins Chat Widget -->`
  }

  const generateReactCode = () => {
    return `import { ChatWidgetProvider } from '@/components/chat/ChatWidgetProvider'

export function MyPage() {
  return (
    <div>
      {/* Your page content */}
      
      <ChatWidgetProvider
        agentName="${config.agentName}"
        greeting="${config.greeting}"
        primaryColor="${config.primaryColor}"
        position="${config.position}"
        showBranding={${config.showBranding}}
      />
    </div>
  )
}`
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleConfigChange = (key: keyof EmbedConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Chat Widget Configuration</h2>
        <p className="text-gray-600">
          Customize your chat widget and generate the embed code for your website.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Configuration Panel */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Widget Settings</h3>
          
          <div className="space-y-4">
            {/* Agent Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Agent Name
              </label>
              <input
                type="text"
                value={config.agentName}
                onChange={(e) => handleConfigChange('agentName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Greeting Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Greeting Message
              </label>
              <textarea
                rows={3}
                value={config.greeting}
                onChange={(e) => handleConfigChange('greeting', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Primary Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Primary Color
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={config.primaryColor}
                  onChange={(e) => handleConfigChange('primaryColor', e.target.value)}
                  className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={config.primaryColor}
                  onChange={(e) => handleConfigChange('primaryColor', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Position */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Position
              </label>
              <select
                value={config.position}
                onChange={(e) => handleConfigChange('position', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="bottom-right">Bottom Right</option>
                <option value="bottom-left">Bottom Left</option>
              </select>
            </div>

            {/* Show Branding */}
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={config.showBranding}
                  onChange={(e) => handleConfigChange('showBranding', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">Show "Powered by Ancerlarins" branding</span>
              </label>
            </div>
          </div>

          {/* Preview Button */}
          <div className="mt-6">
            <a
              href="/widget-demo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview Widget
            </a>
          </div>
        </div>

        {/* Code Generation Panel */}
        <div className="space-y-6">
          {/* HTML Embed Code */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">HTML Embed Code</h3>
              <button
                onClick={() => handleCopy(generateEmbedCode())}
                className="inline-flex items-center px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 mr-1 text-green-600" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="bg-gray-100 rounded p-4 text-sm overflow-x-auto">
              <code>{generateEmbedCode()}</code>
            </pre>
            <p className="text-xs text-gray-500 mt-2">
              Paste this code anywhere in your website's HTML to add the chat widget.
            </p>
          </div>

          {/* React Component Code */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">React Component</h3>
              <button
                onClick={() => handleCopy(generateReactCode())}
                className="inline-flex items-center px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 mr-1 text-green-600" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="bg-gray-100 rounded p-4 text-sm overflow-x-auto">
              <code>{generateReactCode()}</code>
            </pre>
            <p className="text-xs text-gray-500 mt-2">
              For React/Next.js applications, use this component directly.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}