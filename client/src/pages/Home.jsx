import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Brain, Zap, Users, Shield, Sparkles, Bot } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Solutions',
      description: 'Leverage cutting-edge artificial intelligence to solve complex problems and automate workflows.'
    },
    {
      icon: Zap,
      title: 'Flowise Integration',
      description: 'Seamlessly integrate with Flowise for visual AI workflow creation and management.'
    },
    {
      icon: Users,
      title: 'Collaborative Platform',
      description: 'Work together on AI projects with team members and share insights across your organization.'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Built with enterprise-grade security features to protect your data and workflows.'
    }
  ]

  const useCases = [
    {
      icon: Bot,
      title: 'Intelligent Chatbots',
      description: 'Create conversational AI that understands context and provides meaningful responses.',
      link: '/use-cases#chatbot'
    },
    {
      icon: Sparkles,
      title: 'Recommendation Engine',
      description: 'Build personalized recommendation systems that learn from user behavior.',
      link: '/use-cases#recommendation'
    },
    {
      icon: Brain,
      title: 'Image Recognition',
      description: 'Implement computer vision solutions for object detection and image classification.',
      link: '/use-cases#image-recognition'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to the Future of
              <span className="block text-blue-200">AI & Machine Learning</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Discover powerful AI solutions, explore innovative use cases, and build intelligent applications with Flowise integration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/ai-demo"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200 flex items-center justify-center"
              >
                Try AI Demo
                <Zap className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/use-cases"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200 flex items-center justify-center"
              >
                Explore Use Cases
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/projects"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive AI Demo Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bot className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Experience AI in Action
            </h2>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto mb-8">
              Try our interactive AI demo powered by Flowise. Ask any question about technology, 
              programming, cloud services, or artificial intelligence and get intelligent responses in real-time.
            </p>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 max-w-2xl mx-auto mb-8">
              <div className="flex items-center space-x-4 text-left">
                <Zap className="h-8 w-8 text-yellow-300 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">What makes it special?</h3>
                  <ul className="text-purple-100 space-y-1 text-sm">
                    <li>• Real-time responses powered by advanced AI models</li>
                    <li>• Comprehensive knowledge across multiple domains</li>
                    <li>• Conversation memory for contextual understanding</li>
                    <li>• Fallback to enhanced demo mode when offline</li>
                  </ul>
                </div>
              </div>
            </div>
            <Link
              to="/ai-demo"
              className="inline-flex items-center bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-50 transition-colors duration-200 shadow-lg"
            >
              Launch Interactive Demo
              <Zap className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our AI Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform combines the power of artificial intelligence with the simplicity of visual workflow creation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular AI Use Cases
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover how AI and ML can transform your business with these proven use cases.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="card hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                    <useCase.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {useCase.title}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4">
                  {useCase.description}
                </p>
                <Link
                  to={useCase.link}
                  className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
                >
                  Learn More
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Flowise Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                What is Flowise?
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                Flowise is an open-source UI visual tool for building customized LLM flows using LangChain. 
                It allows you to create AI workflows through a drag-and-drop interface, making AI development 
                accessible to everyone.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-600 w-2 h-2 rounded-full mt-2 mr-3"></div>
                  <span className="text-gray-300">Visual workflow builder with drag-and-drop interface</span>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-600 w-2 h-2 rounded-full mt-2 mr-3"></div>
                  <span className="text-gray-300">Integration with multiple LLMs and data sources</span>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-600 w-2 h-2 rounded-full mt-2 mr-3"></div>
                  <span className="text-gray-300">Real-time testing and deployment capabilities</span>
                </div>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
              >
                Learn More About Flowise
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="lg:text-center">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-8 shadow-2xl">
                <Brain className="h-24 w-24 text-white mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
                <p className="text-blue-100 mb-6">
                  Join thousands of developers and businesses using AI to transform their workflows.
                </p>
                <Link
                  to="/contact"
                  className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200"
                >
                  Contact Us Today
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home