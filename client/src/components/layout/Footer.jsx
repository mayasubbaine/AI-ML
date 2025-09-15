import React from 'react'
import { Link } from 'react-router-dom'
import { Brain, Github, Mail, Phone } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-400" />
              <span className="font-bold text-xl">AI/ML Showcase</span>
            </div>
            <p className="text-gray-300 text-sm">
              Showcasing the power of AI and Machine Learning through innovative projects and Flowise integration.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  About Flowise
                </Link>
              </li>
              <li>
                <Link to="/use-cases" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Use Cases
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                  Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Use Cases */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">AI/ML Solutions</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Intelligent Chatbots</li>
              <li>Recommendation Systems</li>
              <li>Image Recognition</li>
              <li>Natural Language Processing</li>
              <li>Computer Vision</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Mail className="h-4 w-4" />
                <span>info@aimlshowcase.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Github className="h-4 w-4" />
                <span>github.com/ai-ml-showcase</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 AI/ML Showcase. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer