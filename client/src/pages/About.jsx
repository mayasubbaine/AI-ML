import React from 'react'
import { ArrowRight, Brain, Zap, Code, Settings, Users, CheckCircle } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: Brain,
      title: 'Visual AI Builder',
      description: 'Create complex AI workflows with an intuitive drag-and-drop interface. No coding required for basic implementations.'
    },
    {
      icon: Zap,
      title: 'Multiple LLM Support',
      description: 'Connect to OpenAI, Anthropic, Hugging Face, and other popular language models with ease.'
    },
    {
      icon: Code,
      title: 'Custom Functions',
      description: 'Extend functionality with custom JavaScript functions and integrate your own APIs seamlessly.'
    },
    {
      icon: Settings,
      title: 'Real-time Testing',
      description: 'Test your AI flows in real-time with built-in debugging tools and instant feedback.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Share workflows with team members and collaborate on AI projects in a centralized platform.'
    }
  ]

  const benefits = [
    'Reduce development time by 80% with visual workflow creation',
    'No need for extensive AI/ML expertise to get started',
    'Seamless integration with existing systems and APIs',
    'Scalable architecture for enterprise deployments',
    'Open-source with active community support',
    'Built-in security features for sensitive data handling'
  ]

  const useCaseExamples = [
    {
      title: 'Customer Support Automation',
      description: 'Build intelligent chatbots that can handle customer queries, escalate complex issues, and provide 24/7 support.',
      workflow: 'Input → Intent Classification → Knowledge Base Search → Response Generation → Human Handoff (if needed)'
    },
    {
      title: 'Document Processing Pipeline',
      description: 'Automatically extract, analyze, and categorize information from documents like contracts, invoices, and reports.',
      workflow: 'Document Upload → Text Extraction → Entity Recognition → Classification → Database Storage'
    },
    {
      title: 'Content Generation System',
      description: 'Create marketing content, blog posts, and social media updates based on your brand guidelines and target audience.',
      workflow: 'Topic Input → Research Phase → Content Generation → Style Adaptation → Quality Review'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Flowise
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-4xl mx-auto">
              An open-source UI visual tool for building customized LLM flows using LangChain. 
              Democratizing AI development through intuitive visual interfaces.
            </p>
          </div>
        </div>
      </section>

      {/* What is Flowise */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                What is Flowise?
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-600">
                  Flowise is a revolutionary platform that makes AI development accessible to everyone. 
                  By providing a visual interface for building Language Learning Model (LLM) flows, 
                  it eliminates the complexity traditionally associated with AI development.
                </p>
                <p className="text-lg text-gray-600">
                  Built on top of LangChain, Flowise allows you to create sophisticated AI workflows 
                  through drag-and-drop components, making it possible for both technical and 
                  non-technical users to harness the power of artificial intelligence.
                </p>
                <p className="text-lg text-gray-600">
                  Whether you're building chatbots, content generators, or complex data processing 
                  pipelines, Flowise provides the tools and flexibility you need to bring your AI 
                  ideas to life.
                </p>
              </div>
            </div>
            <div className="lg:text-center">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg p-8">
                <Brain className="h-32 w-32 text-blue-600 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Visual AI Development
                </h3>
                <p className="text-gray-600">
                  Transform complex AI concepts into simple, visual workflows that anyone can understand and modify.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover what makes Flowise the preferred choice for AI workflow development.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Flowise?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Flowise transforms the way organizations approach AI development, 
                making it faster, more accessible, and more cost-effective than traditional methods.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-8">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Rapid Development
                </h3>
                <p className="text-gray-600 mb-6">
                  Build and deploy AI solutions in hours, not months. Our visual interface 
                  accelerates development while maintaining enterprise-grade quality.
                </p>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-3xl font-bold text-green-600 mb-2">80%</div>
                  <div className="text-sm text-gray-600">Reduction in development time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Case Examples */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Real-World Applications
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how organizations are using Flowise to solve complex business challenges.
            </p>
          </div>
          
          <div className="space-y-8">
            {useCaseExamples.map((example, index) => (
              <div key={index} className="card">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                      {example.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {example.description}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Workflow:</h4>
                    <p className="text-sm text-gray-600">
                      {example.workflow}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Build with Flowise?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of developers and businesses who are already using Flowise to 
            transform their operations with AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://flowiseai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200 flex items-center justify-center"
            >
              Visit Flowise Website
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="https://github.com/FlowiseAI/Flowise"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About