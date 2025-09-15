import React, { useState, useEffect, useRef } from 'react'
import { Bot, Send, Loader, MessageSquare, Settings, Zap, CheckCircle, AlertCircle, Globe } from 'lucide-react'
import api from '../utils/api'

const AIDemo = () => {
  const [question, setQuestion] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [conversationHistory, setConversationHistory] = useState([])
  const [connectionStatus, setConnectionStatus] = useState('checking')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [chatId] = useState(`demo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`)
  const messagesEndRef = useRef(null)

  // Scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [conversationHistory])

  // Check Flowise connection status on component mount
  useEffect(() => {
    checkFlowiseConnection()
  }, [])

  const checkFlowiseConnection = async () => {
    const flowiseUrl = import.meta.env.VITE_FLOWISE_API_URL
    const chatflowId = import.meta.env.VITE_FLOWISE_CHATFLOW_ID
    
    if (!flowiseUrl || !chatflowId) {
      setConnectionStatus('not_configured')
      return
    }

    try {
      // Test connection with a simple health check
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout

      const response = await fetch(`${flowiseUrl}/api/v1/chatflows`, {
        signal: controller.signal,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      clearTimeout(timeoutId)
      
      if (response.ok) {
        // Try to verify our specific chatflow exists
        try {
          const chatflows = await response.json()
          const ourChatflow = chatflows.find(cf => cf.id === chatflowId)
          if (ourChatflow) {
            setConnectionStatus('connected')
          } else {
            setConnectionStatus('chatflow_not_found')
          }
        } catch {
          setConnectionStatus('connected') // Basic connection works
        }
      } else {
        setConnectionStatus('error')
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        setConnectionStatus('timeout')
      } else {
        setConnectionStatus('offline')
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!question.trim() || isLoading) return

    const currentQuestion = question.trim()
    setIsLoading(true)
    setQuestion('')

    // Add question to conversation immediately
    const newEntry = {
      id: Date.now(),
      question: currentQuestion,
      answer: null,
      timestamp: new Date().toLocaleTimeString(),
      isRealAPI: false,
      source: 'Processing...',
      confidence: null,
      processingTime: null
    }
    
    setConversationHistory(prev => [...prev, newEntry])

    try {
      // Call the AI API endpoint with enhanced chat context
      const contextualHistory = conversationHistory.slice(-5).map(entry => ({
        question: entry.question,
        answer: entry.answer,
        category: entry.metadata?.category,
        timestamp: entry.timestamp
      }))
      
      const response = await api.askAI(currentQuestion, { 
        chatId,
        conversationHistory: contextualHistory,
        sessionContext: {
          questionCount: conversationHistory.length + 1,
          sessionId: chatId,
          timestamp: Date.now()
        }
      })
      
      const aiResponse = response.data.answer
      
      // Update the conversation with the actual answer
      setConversationHistory(prev => 
        prev.map(entry => 
          entry.id === newEntry.id 
            ? { 
                ...entry, 
                answer: aiResponse,
                confidence: response.data.confidence,
                processingTime: response.data.processingTime,
                source: response.data.source,
                isRealAPI: response.data.metadata?.isRealAPI || false,
                metadata: {
                  ...response.data.metadata,
                  variation: response.data.metadata?.variation,
                  category: response.data.metadata?.category
                }
              }
            : entry
        )
      )
    } catch (error) {
      console.error('AI question error:', error)
      
      // Update with error message
      setConversationHistory(prev => 
        prev.map(entry => 
          entry.id === newEntry.id 
            ? { 
                ...entry, 
                answer: `I apologize, but I encountered an error processing your question: ${error.message}. Please try again.`,
                source: 'Error',
                isError: true
              }
            : entry
        )
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const ConnectionStatus = ({ status }) => {
    const statusConfig = {
      checking: { 
        color: 'text-yellow-600', 
        bg: 'bg-yellow-100', 
        text: 'Checking Connection...', 
        icon: <Loader className="h-4 w-4 animate-spin" />
      },
      connected: { 
        color: 'text-green-600', 
        bg: 'bg-green-100', 
        text: 'Flowise Connected', 
        icon: <CheckCircle className="h-4 w-4" />
      },
      offline: { 
        color: 'text-red-600', 
        bg: 'bg-red-100', 
        text: 'Flowise Offline', 
        icon: <AlertCircle className="h-4 w-4" />
      },
      error: { 
        color: 'text-red-600', 
        bg: 'bg-red-100', 
        text: 'Connection Error', 
        icon: <AlertCircle className="h-4 w-4" />
      },
      timeout: { 
        color: 'text-orange-600', 
        bg: 'bg-orange-100', 
        text: 'Connection Timeout', 
        icon: <AlertCircle className="h-4 w-4" />
      },
      chatflow_not_found: { 
        color: 'text-orange-600', 
        bg: 'bg-orange-100', 
        text: 'Chatflow Not Found', 
        icon: <AlertCircle className="h-4 w-4" />
      },
      not_configured: { 
        color: 'text-blue-600', 
        bg: 'bg-blue-100', 
        text: 'Demo Mode', 
        icon: <Bot className="h-4 w-4" />
      }
    }

    const config = statusConfig[status] || statusConfig.checking

    return (
      <div className={`px-3 py-2 rounded-full text-sm font-medium ${config.bg} ${config.color} flex items-center gap-2`}>
        {config.icon}
        <span>{config.text}</span>
      </div>
    )
  }

  const exampleQuestions = [
    'What is AWS and how does it work?',
    'Explain machine learning in simple terms',
    'How does React differ from Vue.js?',
    'What are the benefits of using Docker?',
    'Compare Python and JavaScript for web development',
    'What is artificial intelligence?',
    'How does MongoDB work?',
    'Explain Kubernetes container orchestration'
  ]

  const clearHistory = () => {
    setConversationHistory([])
  }

  const retryConnection = () => {
    setConnectionStatus('checking')
    checkFlowiseConnection()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Interactive AI Demo</h1>
                <p className="text-gray-600">Powered by Flowise AI</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <ConnectionStatus status={connectionStatus} />
              <button
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Panel */}
      {isSettingsOpen && (
        <div className="bg-blue-50 border-b">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <h3 className="font-semibold text-gray-900 mb-3">Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Flowise URL:</span>
                <span className="ml-2 text-gray-600">
                  {import.meta.env.VITE_FLOWISE_API_URL || 'Not configured'}
                </span>
              </div>
              <div>
                <span className="font-medium">Chatflow ID:</span>
                <span className="ml-2 text-gray-600">
                  {import.meta.env.VITE_FLOWISE_CHATFLOW_ID || 'Not configured'}
                </span>
              </div>
              <div>
                <span className="font-medium">Chat Session:</span>
                <span className="ml-2 text-gray-600 font-mono text-xs">{chatId}</span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={retryConnection}
                  className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors"
                >
                  Retry Connection
                </button>
                <a
                  href="http://localhost:3000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-gray-600 text-white rounded text-xs hover:bg-gray-700 transition-colors flex items-center gap-1"
                >
                  <Globe className="h-3 w-3" />
                  Open Flowise
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Chat Interface */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bot className="h-8 w-8" />
                <div>
                  <h2 className="text-xl font-semibold">AI Assistant</h2>
                  <p className="text-blue-100">Ask me anything about technology, AI, programming, or cloud services</p>
                </div>
              </div>
              {conversationHistory.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm"
                >
                  Clear Chat
                </button>
              )}
            </div>
          </div>

          {/* Chat Messages */}
          <div className="p-6">
            {conversationHistory.length === 0 ? (
              <div className="text-center py-12">
                <Bot className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Welcome to the AI Demo!</h3>
                <p className="text-gray-600 mb-6">
                  Start a conversation by asking any question. I can help with technology, programming, 
                  cloud services, AI/ML concepts, and much more.
                </p>
                
                {/* Example Questions */}
                <div className="max-w-2xl mx-auto">
                  <p className="text-sm text-gray-500 mb-3">Try asking:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {exampleQuestions.slice(0, 6).map((example, idx) => (
                      <button
                        key={idx}
                        onClick={() => setQuestion(example)}
                        className="text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-sm"
                      >
                        "{example}"
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6 max-h-96 overflow-y-auto">
                {conversationHistory.map((entry) => (
                  <div key={entry.id} className="space-y-4">
                    {/* User Question */}
                    <div className="flex justify-end">
                      <div className="max-w-xs lg:max-w-md">
                        <div className="bg-blue-600 text-white rounded-lg rounded-br-none px-4 py-3">
                          <p>{entry.question}</p>
                        </div>
                        <div className="text-right text-xs text-gray-500 mt-1">
                          {entry.timestamp}
                        </div>
                      </div>
                    </div>

                    {/* AI Response */}
                    <div className="flex justify-start">
                      <div className="max-w-xs lg:max-w-md">
                        <div className="flex items-start space-x-2">
                          <Bot className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                          <div className="flex-1">
                            {entry.answer ? (
                              <div className={`rounded-lg rounded-bl-none px-4 py-3 ${
                                entry.isError ? 'bg-red-50 border border-red-200' : 'bg-gray-100'
                              }`}>
                                <p className={`leading-relaxed ${entry.isError ? 'text-red-700' : 'text-gray-800'}`}>
                                  {entry.answer}
                                </p>
                                
                                {/* Metadata */}
                                {!entry.isError && (
                                  <div className="mt-3 pt-3 border-t border-gray-200">
                                    <div className="flex items-center justify-between text-xs text-gray-500">
                                      <div className="flex items-center space-x-4">
                                        <span className={`px-2 py-1 rounded text-xs ${
                                          entry.isRealAPI 
                                            ? 'bg-green-100 text-green-700' 
                                            : 'bg-blue-100 text-blue-700'
                                        }`}>
                                          {entry.source}
                                        </span>
                                        {entry.confidence && (
                                          <span>Confidence: {(entry.confidence * 100).toFixed(0)}%</span>
                                        )}
                                        {entry.metadata?.variation && (
                                          <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs">
                                            Variant #{entry.metadata.variation}
                                          </span>
                                        )}
                                      </div>
                                      {entry.processingTime && (
                                        <span>{entry.processingTime}</span>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="bg-gray-100 rounded-lg rounded-bl-none px-4 py-3">
                                <div className="flex items-center space-x-2">
                                  <Loader className="h-4 w-4 animate-spin text-blue-600" />
                                  <span className="text-gray-600">Thinking...</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input Form */}
          <div className="border-t bg-gray-50 p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your question here... (Press Enter to send, Shift+Enter for new line)"
                  className="w-full p-4 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={3}
                  disabled={isLoading}
                  maxLength={500}
                />
                <div className="absolute bottom-3 right-3 flex items-center space-x-2">
                  <span className="text-xs text-gray-400">
                    {question.length}/500
                  </span>
                  <button
                    type="submit"
                    disabled={!question.trim() || isLoading}
                    className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isLoading ? (
                      <Loader className="h-5 w-5 animate-spin" />
                    ) : (
                      <Send className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>
              
              {/* Quick Actions */}
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-gray-500">Quick questions:</span>
                {exampleQuestions.slice(0, 4).map((example, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setQuestion(example)}
                    disabled={isLoading}
                    className="text-xs bg-white text-blue-700 px-3 py-1 rounded-full hover:bg-blue-50 transition-colors disabled:opacity-50 border border-blue-200"
                  >
                    {example.split(' ').slice(0, 4).join(' ')}...
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>

        {/* Info Panel */}
        <div className="mt-6 bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
            <MessageSquare className="h-5 w-5 mr-2" />
            How It Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div>
              <div className="font-medium text-gray-900 mb-1">🔄 Real-time Processing</div>
              <p>Questions are sent to Flowise AI for intelligent processing with contextual understanding.</p>
            </div>
            <div>
              <div className="font-medium text-gray-900 mb-1">🧠 Smart Responses</div>
              <p>Advanced language models provide accurate, detailed answers across multiple domains.</p>
            </div>
            <div>
              <div className="font-medium text-gray-900 mb-1">💾 Conversation Memory</div>
              <p>Maintains context throughout the conversation for more relevant follow-up responses.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIDemo