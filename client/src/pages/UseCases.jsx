import React, { useState, useEffect } from 'react'
import { Bot, Star, Eye, MessageSquare, ArrowRight, Play, CheckCircle, Send, Loader } from 'lucide-react'
import api from '../utils/api'

const UseCases = () => {
  const [activeDemo, setActiveDemo] = useState(null)
  const [demoResults, setDemoResults] = useState({})
  const [loading, setLoading] = useState({})

  const useCases = [
    {
      id: 'chatbot',
      icon: Bot,
      title: 'Intelligent Chatbots',
      description: 'Create conversational AI that understands context, maintains conversation history, and provides intelligent responses.',
      features: [
        'Natural language understanding',
        'Context-aware responses',
        'Multi-turn conversations',
        'Integration with knowledge bases',
        'Sentiment analysis',
        'Intent recognition'
      ],
      demo: {
        type: 'chatbot',
        placeholder: 'Ask me anything about AI and machine learning...',
        examples: [
          'What is machine learning?',
          'How do neural networks work?',
          'Explain the difference between AI and ML'
        ]
      },
      benefits: [
        '24/7 customer support availability',
        'Reduced response time from hours to seconds',
        'Consistent service quality',
        'Multilingual support capabilities'
      ]
    },
    {
      id: 'recommendation',
      icon: Star,
      title: 'Recommendation Systems',
      description: 'Build personalized recommendation engines that learn from user behavior and preferences to suggest relevant content.',
      features: [
        'Collaborative filtering',
        'Content-based recommendations',
        'Hybrid recommendation models',
        'Real-time personalization',
        'A/B testing capabilities',
        'Performance analytics'
      ],
      demo: {
        type: 'recommendation',
        placeholder: 'Enter your interests (e.g., machine learning, web development)',
        examples: [
          'machine learning, data science',
          'web development, javascript',
          'mobile apps, react native'
        ]
      },
      benefits: [
        'Increased user engagement by 40%',
        'Higher conversion rates',
        'Improved customer satisfaction',
        'Reduced content discovery time'
      ]
    },
    {
      id: 'image-recognition',
      icon: Eye,
      title: 'Image Recognition',
      description: 'Implement computer vision solutions for object detection, image classification, and visual content analysis.',
      features: [
        'Object detection and classification',
        'Facial recognition',
        'OCR (Optical Character Recognition)',
        'Image quality assessment',
        'Content moderation',
        'Medical image analysis'
      ],
      demo: {
        type: 'image-recognition',
        placeholder: 'Enter image URL to analyze',
        examples: [
          'https://example.com/image1.jpg',
          'https://example.com/photo.png',
          'https://example.com/document.jpg'
        ]
      },
      benefits: [
        'Automated quality control',
        'Enhanced security systems',
        'Improved accessibility features',
        'Streamlined content management'
      ]
    }
  ]

  const runDemo = async (useCase, input) => {
    if (!input.trim()) return

    setLoading(prev => ({ ...prev, [useCase.id]: true }))
    
    try {
      let mockResult
      switch (useCase.demo.type) {
        case 'chatbot':
          // Use the actual AI API for chatbot demo
          const aiResponse = await api.askAI(input)
          mockResult = {
            aiResponse: aiResponse.data.answer,
            confidence: aiResponse.data.confidence,
            processingTime: aiResponse.data.processingTime,
            source: aiResponse.data.source
          }
          break
        case 'recommendation':
          const preferences = input.split(',').map(p => p.trim())
          mockResult = {
            recommendations: [
              {
                title: `${preferences[0] || 'AI'} Course - Advanced`,
                description: 'Comprehensive course covering latest techniques',
                relevanceScore: 0.95
              },
              {
                title: `${preferences[1] || 'ML'} Workshop`,
                description: 'Hands-on workshop with real-world projects',
                relevanceScore: 0.87
              },
              {
                title: `${preferences[0] || 'Data Science'} Bootcamp`,
                description: 'Intensive training program',
                relevanceScore: 0.82
              }
            ]
          }
          break
        case 'image-recognition':
          mockResult = {
            results: [
              { label: 'Person', confidence: 0.96 },
              { label: 'Computer', confidence: 0.89 },
              { label: 'Desk', confidence: 0.73 },
              { label: 'Book', confidence: 0.65 }
            ],
            processingTime: '1.2s'
          }
          break
        default:
          throw new Error('Unknown demo type')
      }

      setDemoResults(prev => ({
        ...prev,
        [useCase.id]: mockResult
      }))
    } catch (error) {
      console.error('Demo error:', error)
      setDemoResults(prev => ({
        ...prev,
        [useCase.id]: {
          error: error.message || 'Demo failed. Please try again.'
        }
      }))
    } finally {
      setLoading(prev => ({ ...prev, [useCase.id]: false }))
    }
  }

  const ConnectionStatus = ({ status }) => {
    const statusConfig = {
      checking: { color: 'text-yellow-600', bg: 'bg-yellow-100', text: 'Checking...', icon: '🔄' },
      connected: { color: 'text-green-600', bg: 'bg-green-100', text: 'Flowise Connected', icon: '✅' },
      offline: { color: 'text-red-600', bg: 'bg-red-100', text: 'Flowise Offline', icon: '🔴' },
      error: { color: 'text-red-600', bg: 'bg-red-100', text: 'Connection Error', icon: '❌' },
      not_configured: { color: 'text-gray-600', bg: 'bg-gray-100', text: 'Demo Mode', icon: '🤖' }
    }

    const config = statusConfig[status] || statusConfig.checking

    return (
      <div className={`px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.color} flex items-center gap-1`}>
        <span>{config.icon}</span>
        <span>{config.text}</span>
      </div>
    )
  }

  const AIQuestionBox = () => {
    const [question, setQuestion] = useState('')
    const [answer, setAnswer] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [conversationHistory, setConversationHistory] = useState([])
    const [connectionStatus, setConnectionStatus] = useState('checking')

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
        // Test connection with a simple request
        const response = await fetch(`${flowiseUrl}/api/v1/chatflows`)
        if (response.ok) {
          setConnectionStatus('connected')
        } else {
          setConnectionStatus('error')
        }
      } catch (error) {
        setConnectionStatus('offline')
      }
    }

    const handleSubmit = async (e) => {
      e.preventDefault()
      if (!question.trim() || isLoading) return

      const currentQuestion = question.trim()
      setIsLoading(true)
      setQuestion('')

      // Add question to conversation
      const newEntry = {
        id: Date.now(),
        question: currentQuestion,
        answer: '',
        timestamp: new Date().toLocaleTimeString(),
        isRealAPI: false,
        source: 'Mock AI'
      }
      
      setConversationHistory(prev => [...prev, newEntry])

      try {
        // Call the AI API endpoint
        const response = await api.askAI(currentQuestion, {
          conversationHistory: conversationHistory.slice(-3) // Include last 3 exchanges for context
        })
        const aiResponse = response.data.answer
        
        // Update the conversation with the answer
        setConversationHistory(prev => 
          prev.map(entry => 
            entry.id === newEntry.id 
              ? { 
                  ...entry, 
                  answer: aiResponse,
                  confidence: response.data.confidence,
                  processingTime: response.data.processingTime,
                  source: response.data.source,
                  isRealAPI: response.data.metadata?.isRealAPI || false
                }
              : entry
          )
        )
        setAnswer(aiResponse)
      } catch (error) {
        console.error('AI question error:', error)
        setConversationHistory(prev => 
          prev.map(entry => 
            entry.id === newEntry.id 
              ? { ...entry, answer: 'I apologize, but I am having trouble processing your question right now. Please try again.' }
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

    return (
      <div className="bg-white rounded-xl shadow-2xl p-8">
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
              <Bot className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">AI Assistant</h3>
              <p className="text-gray-600">Ask me anything about AI, machine learning, cloud services, or technology</p>
            </div>
            <div className="ml-4">
              <ConnectionStatus status={connectionStatus} />
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about machine learning, AI applications, neural networks, data science, or any related topic..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
                disabled={isLoading}
              />
              <div className="absolute bottom-3 right-3">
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
            
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-gray-500">Try asking:</span>
              {[
                'What is AWS?',
                'Explain machine learning',
                'How does React work?',
                'What is Docker?',
                'Python vs JavaScript',
                'MongoDB database basics'
              ].map((example, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setQuestion(example)}
                  disabled={isLoading}
                  className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors disabled:opacity-50"
                >
                  {example}
                </button>
              ))}
            </div>
          </form>
        </div>
        
        {/* Conversation History */}
        {conversationHistory.length > 0 && (
          <div className="space-y-6 max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-gray-900 flex items-center">
                <MessageSquare className="h-5 w-5 mr-2" />
                Conversation History
              </h4>
              <button
                onClick={() => setConversationHistory([])}
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Clear History
              </button>
            </div>
            {conversationHistory.slice().reverse().map((entry) => (
              <div key={entry.id} className="border-l-4 border-blue-500 pl-4 py-2">
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-gray-900">Your Question:</p>
                    <span className="text-xs text-gray-500">{entry.timestamp}</span>
                  </div>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{entry.question}</p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-blue-600 flex items-center">
                      <Bot className="h-4 w-4 mr-1" />
                      AI Assistant:
                    </p>
                    {entry.source && (
                      <span className={`text-xs px-2 py-1 rounded ${
                        entry.isRealAPI 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {entry.source}
                      </span>
                    )}
                  </div>
                  {entry.answer ? (
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-gray-800 leading-relaxed mb-3">{entry.answer}</p>
                      {entry.confidence && (
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Confidence: {(entry.confidence * 100).toFixed(0)}%</span>
                          {entry.processingTime && (
                            <span>Processing time: {entry.processingTime}</span>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-blue-50 p-4 rounded-lg flex items-center">
                      <Loader className="h-4 w-4 animate-spin mr-2 text-blue-600" />
                      <span className="text-blue-600">Thinking...</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  const DemoSection = ({ useCase }) => {
    const [input, setInput] = useState('')
    const result = demoResults[useCase.id]
    const isLoading = loading[useCase.id]

    return (
      <div className="mt-6 bg-gray-50 rounded-lg p-6">
        <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
          <Play className="h-5 w-5 mr-2 text-blue-600" />
          Try Interactive Demo
        </h4>
        
        <div className="space-y-4">
          <div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={useCase.demo.placeholder}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && runDemo(useCase, input)}
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">Try examples:</span>
            {useCase.demo.examples.map((example, idx) => (
              <button
                key={idx}
                onClick={() => setInput(example)}
                className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 transition-colors"
              >
                {example}
              </button>
            ))}
          </div>
          
          <button
            onClick={() => runDemo(useCase, input)}
            disabled={!input.trim() || isLoading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Processing...' : 'Run Demo'}
          </button>
          
          {result && (
            <div className="mt-4 p-4 bg-white rounded border">
              <h5 className="font-medium text-gray-900 mb-2">Result:</h5>
              {result.error ? (
                <p className="text-red-600">{result.error}</p>
              ) : (
                <div className="space-y-2">
                  {useCase.demo.type === 'chatbot' && (
                    <div>
                      <p className="text-gray-700 mb-2">{result.aiResponse}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                        <span>Source: {result.source || 'AI Assistant'}</span>
                        {result.confidence && (
                          <span>Confidence: {(result.confidence * 100).toFixed(0)}%</span>
                        )}
                        <span>Response time: {result.processingTime || '~2.3s'}</span>
                      </div>
                    </div>
                  )}
                  {useCase.demo.type === 'recommendation' && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">
                        Found {result.recommendations?.length || 0} recommendations:
                      </p>
                      {result.recommendations?.map((rec, idx) => (
                        <div key={idx} className="border-l-2 border-blue-500 pl-3 mb-2">
                          <p className="font-medium">{rec.title}</p>
                          <p className="text-sm text-gray-600">{rec.description}</p>
                          <p className="text-xs text-blue-600">Relevance: {(rec.relevanceScore * 100).toFixed(0)}%</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {useCase.demo.type === 'image-recognition' && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Detected objects:</p>
                      {result.results?.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center py-1">
                          <span className="font-medium">{item.label}</span>
                          <span className="text-sm text-gray-600">{(item.confidence * 100).toFixed(1)}%</span>
                        </div>
                      ))}
                      <p className="text-xs text-gray-500 mt-2">Processing time: {result.processingTime}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              AI/ML Use Cases
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-4xl mx-auto">
              Explore practical applications of artificial intelligence and machine learning 
              with interactive demos powered by Flowise.
            </p>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {useCases.map((useCase, index) => (
              <div key={useCase.id} id={useCase.id} className="bg-white rounded-xl shadow-lg p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center mb-6">
                      <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mr-4">
                        <useCase.icon className="h-8 w-8 text-blue-600" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900">
                          {useCase.title}
                        </h2>
                      </div>
                    </div>
                    
                    <p className="text-lg text-gray-600 mb-6">
                      {useCase.description}
                    </p>
                    
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features:</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {useCase.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Business Benefits:</h3>
                    <div className="space-y-3 mb-6">
                      {useCase.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start">
                          <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-2">Industry Applications</h4>
                      <p className="text-gray-600 text-sm">
                        {useCase.id === 'chatbot' && 'E-commerce, Healthcare, Banking, Education, Customer Service'}
                        {useCase.id === 'recommendation' && 'E-commerce, Streaming Services, Social Media, News, Content Platforms'}
                        {useCase.id === 'image-recognition' && 'Healthcare, Retail, Security, Manufacturing, Agriculture, Automotive'}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Interactive Demo */}
                <DemoSection useCase={useCase} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Question Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ask Our AI Assistant
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-2">
              Have questions about AI/ML? Ask our intelligent assistant powered by advanced language models.
            </p>
            <p className="text-sm text-blue-200 max-w-2xl mx-auto">
              💡 <strong>Developer Note:</strong> This demo uses mock responses. Connect to real Flowise API by updating the endpoint in <code className="bg-blue-800 px-2 py-1 rounded">src/utils/api.js</code>
            </p>
          </div>
          
          <AIQuestionBox />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Implement These Solutions?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Our team can help you implement these AI/ML solutions in your organization. 
            Contact us to discuss your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
            >
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="/projects"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors duration-200"
            >
              View Our Projects
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default UseCases