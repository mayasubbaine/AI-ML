// Mock API utilities for frontend-only mode
// In a real application, you would connect these to your actual backend API

// Configuration for Flowise API
const FLOWISE_CONFIG = {
  apiUrl: import.meta.env.VITE_FLOWISE_API_URL || 'http://localhost:3000',
  apiKey: import.meta.env.VITE_FLOWISE_API_KEY || '',
  chatflowId: import.meta.env.VITE_FLOWISE_CHATFLOW_ID || '',
  debugMode: import.meta.env.VITE_DEBUG_MODE === 'true'
}

// Helper function to make Flowise API calls
const callFlowiseAPI = async (question, options = {}) => {
  const {
    chatflowId = FLOWISE_CONFIG.chatflowId,
    apiKey = FLOWISE_CONFIG.apiKey,
    chatId = `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  } = options

  if (!chatflowId) {
    throw new Error('Flowise chatflow ID not configured. Please set VITE_FLOWISE_CHATFLOW_ID in your .env file')
  }

  const url = `${FLOWISE_CONFIG.apiUrl}/api/v1/prediction/${chatflowId}`
  
  const requestBody = {
    question: question,
    chatId: chatId,
    ...(options.overrideConfig && { overrideConfig: options.overrideConfig })
  }

  const headers = {
    'Content-Type': 'application/json',
    ...(apiKey && { 'Authorization': `Bearer ${apiKey}` })
  }

  if (FLOWISE_CONFIG.debugMode) {
    console.log('🔄 Flowise API Request:', { url, requestBody, headers })
  }

  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(requestBody)
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Flowise API error (${response.status}): ${errorText}`)
  }

  const data = await response.json()
  
  if (FLOWISE_CONFIG.debugMode) {
    console.log('✅ Flowise API Response:', data)
  }

  return data
}

// Advanced AI response generator with real-time context awareness and dynamic responses
const generateIntelligentResponse = (question, conversationHistory = [], sessionData = {}) => {
  const lowerQ = question.toLowerCase().trim()
  const words = lowerQ.split(' ')
  
  // Generate unique session context for varied responses
  const sessionId = sessionData.chatId || 'default'
  const questionCount = conversationHistory.length + 1
  const timeOfDay = new Date().getHours()
  
  // Extract key concepts from the question with enhanced context
  const concepts = {
    isQuestion: lowerQ.includes('what') || lowerQ.includes('how') || lowerQ.includes('why') || lowerQ.includes('when') || lowerQ.includes('where') || lowerQ.includes('?'),
    isComparison: lowerQ.includes('vs') || lowerQ.includes('versus') || lowerQ.includes('difference') || lowerQ.includes('compare'),
    isExplanation: lowerQ.includes('explain') || lowerQ.includes('describe') || lowerQ.includes('tell me'),
    isExample: lowerQ.includes('example') || lowerQ.includes('show me'),
    isFollowUp: lowerQ.includes('more') || lowerQ.includes('also') || lowerQ.includes('furthermore') || lowerQ.includes('additionally'),
    context: conversationHistory.slice(-3), // Last 3 exchanges for context
    previousTopics: conversationHistory.map(h => h.metadata?.category || 'general'),
    questionNumber: questionCount,
    sessionContext: sessionId,
    timeContext: timeOfDay < 12 ? 'morning' : timeOfDay < 18 ? 'afternoon' : 'evening'
  }
  
  // Add contextual memory to avoid repetition
  const recentAnswers = conversationHistory.slice(-2).map(h => h.answer?.substring(0, 100) || '')
  const shouldVaryResponse = recentAnswers.some(ans => ans.length > 0)

  // Cloud Services - Enhanced responses with context awareness
  if (lowerQ.includes('aws') || lowerQ.includes('amazon web services')) {
    // Check if this is a follow-up or repeat question
    const hasDiscussedAWS = concepts.previousTopics.includes('cloud_services') || concepts.previousTopics.includes('cloud_comparison')
    
    if (concepts.isComparison && (lowerQ.includes('azure') || lowerQ.includes('google'))) {
      const responses = [
        'AWS, Azure, and Google Cloud are the three major cloud platforms, each with distinct strengths: **AWS** leads in market share and service breadth with 200+ services, excellent for startups to enterprises. **Azure** excels in enterprise integration and hybrid cloud, especially for Microsoft-centric organizations. **Google Cloud** specializes in data analytics, AI/ML services, and Kubernetes. AWS offers the most comprehensive service catalog including EC2, S3, Lambda, and RDS. Azure provides seamless integration with Office 365 and Active Directory. Google Cloud provides superior BigQuery, TensorFlow integration, and competitive pricing for compute-intensive workloads.',
        'When comparing the big three cloud providers: **AWS dominates with 32% market share** and the most mature service ecosystem - it\'s like the "Swiss Army knife" of cloud computing. **Microsoft Azure (22% market share)** is the enterprise favorite, seamlessly integrating with Windows Server, SQL Server, and Office 365 - perfect for companies already in the Microsoft ecosystem. **Google Cloud (9% market share)** is the data science powerhouse, offering superior machine learning tools, BigQuery for analytics, and Kubernetes (which Google created). **Pricing**: Google Cloud often offers the best compute pricing, Azure provides hybrid cloud cost benefits, while AWS offers the most pricing options and reserved instance discounts.',
        'The cloud platform choice often depends on your specific needs: **AWS** is ideal for startups and companies wanting the broadest service selection - think Netflix, Airbnb. **Azure** dominates in enterprise environments, especially Fortune 500 companies with existing Microsoft infrastructure. **Google Cloud** attracts data-driven companies and ML-focused startups - used by Spotify, Twitter for analytics. **Key differentiators**: AWS has Lambda (serverless pioneer), Azure has seamless Active Directory integration, Google Cloud has the best AI/ML tools. All three offer global coverage, but AWS has the most regions (31+ vs Azure\'s 30+ vs Google\'s 25+).'
      ]
      const responseIndex = (questionCount + sessionId.length) % responses.length
      return {
        answer: responses[responseIndex],
        confidence: 0.97,
        category: 'cloud_comparison',
        variation: responseIndex + 1
      }
    }
    
    if (hasDiscussedAWS && concepts.isFollowUp) {
      // Provide advanced AWS information for follow-ups
      const advancedResponses = [
        'AWS has evolved significantly since 2006 - here are some **advanced capabilities**: **AWS Lambda** enables serverless computing (pay per execution), **Amazon SageMaker** provides end-to-end ML workflows, **AWS Fargate** offers serverless containers. **Global infrastructure**: AWS operates in 31 geographic regions with 99 Availability Zones, offering ultra-low latency. **Enterprise features**: AWS Organizations for multi-account management, AWS Control Tower for governance, and AWS Well-Architected Framework for optimization. **Emerging services**: AWS Ground Station for satellite data, AWS Wavelength for 5G edge computing, and AWS Outposts for hybrid cloud.',
        'AWS pricing models offer flexibility: **On-Demand** (pay-as-you-go), **Reserved Instances** (up to 75% savings for 1-3 year commitments), **Spot Instances** (up to 90% savings for fault-tolerant workloads), and **Savings Plans** (flexible pricing for consistent usage). **Cost optimization tools**: AWS Cost Explorer, AWS Budgets, AWS Trusted Advisor. **Real-world example**: A startup can start with $100/month on AWS and scale to thousands without infrastructure changes - companies like Instagram scaled from 0 to billion users on AWS infrastructure.'
      ]
      const responseIndex = questionCount % advancedResponses.length
      return {
        answer: advancedResponses[responseIndex],
        confidence: 0.96,
        category: 'cloud_services_advanced'
      }
    }
    
    // Primary AWS responses with variation
    const primaryResponses = [
      'Amazon Web Services (AWS) is the world\'s most comprehensive cloud computing platform, offering over 200 fully featured services globally. Core services include **EC2** (virtual servers), **S3** (object storage), **RDS** (managed databases), **Lambda** (serverless functions), and **VPC** (virtual networks). AWS operates across 31+ geographic regions with 99+ availability zones, providing high availability and low latency. It uses a pay-as-you-go pricing model, making it cost-effective for businesses of all sizes. Popular use cases include web hosting, data backup, big data analytics, machine learning with SageMaker, and IoT applications. AWS also provides enterprise-grade security, compliance certifications, and 24/7 support.',
      'AWS (Amazon Web Services) revolutionized cloud computing by making enterprise-grade infrastructure accessible to everyone from startups to Fortune 500 companies. **Think of AWS as renting a supercomputer** - instead of buying expensive servers, you rent computing power, storage, and services as needed. **Key advantages**: Instant scalability (handle traffic spikes automatically), global reach (deploy worldwide in minutes), and cost efficiency (pay only for what you use). **Popular services**: EC2 for virtual machines, S3 for file storage (Netflix stores movies here), RDS for databases, and Lambda for code that runs without servers. Over 1 million companies use AWS, including NASA, Samsung, and McDonald\'s.',
      'Amazon Web Services transforms how businesses handle technology infrastructure. **Founded in 2006**, AWS pioneered the "Infrastructure as a Service" model - imagine having access to Amazon\'s massive data centers without building your own. **Core benefits**: No upfront costs, automatic scaling during busy periods, 99.99% uptime guarantee, and enterprise-level security. **Real-world impact**: Startups can compete with large corporations using the same infrastructure, companies save 20-50% on IT costs, and developers can deploy applications globally in minutes. **Key services breakdown**: Compute (EC2), Storage (S3), Database (RDS), Networking (VPC), and AI/ML (SageMaker).'
    ]
    const responseIndex = (questionCount + timeOfDay) % primaryResponses.length
    return {
      answer: primaryResponses[responseIndex],
      confidence: 0.98,
      category: 'cloud_services',
      variation: responseIndex + 1
    }
  }

  // Programming Languages - Context-aware responses with variation
  if (lowerQ.includes('python')) {
    const hasPythonContext = concepts.previousTopics.includes('programming') || concepts.previousTopics.includes('ai_programming')
    
    if (concepts.isComparison && lowerQ.includes('javascript')) {
      const comparisonResponses = [
        'Python and JavaScript serve different primary purposes but both are versatile: **Python** is interpreted, strongly typed, and excels in data science, AI/ML, automation, and backend development. It has clean, readable syntax and extensive libraries like NumPy, Pandas, TensorFlow. **JavaScript** is also interpreted but weakly typed, essential for web development (frontend/backend with Node.js). JavaScript offers real-time interactivity, asynchronous programming with async/await, and a massive ecosystem (npm). Python is better for data analysis, scientific computing, and AI. JavaScript dominates web development and real-time applications. Both have excellent community support and job market demand.',
        '**Python vs JavaScript** - two powerhouses with distinct strengths: **Python\'s philosophy**: "Simple is better than complex" - it reads like English, making it perfect for beginners and data scientists. **JavaScript\'s superpower**: It runs everywhere - browsers, servers (Node.js), mobile apps, even desktop applications. **Performance**: JavaScript is faster for web applications due to V8 engine optimization, while Python excels in data processing with optimized libraries. **Job market**: Python dominates in AI/ML, automation, and scientific computing ($95k average salary). JavaScript rules web development and startup environments ($85k average salary). **Learning curve**: Python is easier to start, JavaScript has more gotchas but greater immediate job opportunities.',
        'The Python vs JavaScript debate often comes down to your career goals: **Choose Python if** you\'re interested in data science, AI/ML, automation, or scientific computing - companies like Google, Netflix, Instagram use Python extensively. **Choose JavaScript if** you want to build web applications, work at startups, or need quick prototyping - used by Facebook, Uber, WhatsApp. **Syntax difference**: Python uses indentation for structure (clean but strict), JavaScript uses brackets (flexible but can be messy). **Libraries**: Python has 300k+ packages on PyPI, JavaScript has 1.3M+ on npm. **Trend**: Python is fastest-growing language due to AI boom, JavaScript remains most popular for web development.'
      ]
      const responseIndex = (questionCount + sessionId.length) % comparisonResponses.length
      return {
        answer: comparisonResponses[responseIndex],
        confidence: 0.96,
        category: 'programming_comparison',
        variation: responseIndex + 1
      }
    }
    
    if (lowerQ.includes('ai') || lowerQ.includes('machine learning')) {
      const aiPythonResponses = [
        'Python dominates AI and machine learning due to its simplicity and powerful libraries. **Key AI/ML libraries include**: TensorFlow and PyTorch for deep learning, Scikit-learn for traditional ML, NumPy for numerical computing, Pandas for data manipulation, and Matplotlib/Seaborn for visualization. Python\'s readable syntax allows data scientists to focus on algorithms rather than complex code. Popular AI frameworks like Keras, OpenCV (computer vision), and NLTK (natural language processing) are Python-native. Major tech companies use Python for AI: Google (TensorFlow), Facebook (PyTorch), Netflix (recommendation systems). Python also integrates well with big data tools like Apache Spark and cloud AI services.',
        '**Why Python rules AI/ML**: It\'s not just about the libraries - it\'s about the ecosystem. **Data pipeline**: Python handles everything from data collection (BeautifulSoup, Scrapy) to model deployment (Flask, FastAPI). **Real examples**: Netflix uses Python for their recommendation algorithm, Tesla for autonomous driving, Spotify for music recommendations. **Key advantages**: Jupyter Notebooks for interactive development, extensive documentation, and huge community support. **Performance**: While Python is slower than C++, AI/ML libraries are written in C/C++ under the hood (NumPy, TensorFlow), giving you the best of both worlds. **Career impact**: Python AI/ML engineers earn $120k+ average salary.',
        'Python\'s AI dominance stems from its **"batteries included" philosophy** and research-friendly environment. **Academic roots**: Most AI research papers include Python code, creating a feedback loop of innovation. **Industry adoption**: 69% of ML engineers use Python (Stack Overflow 2023). **Practical workflow**: Data cleaning with Pandas → Model training with Scikit-learn/TensorFlow → Deployment with Docker + FastAPI. **Emerging trends**: Python supports cutting-edge AI like GPT models (Hugging Face), computer vision (OpenCV), and reinforcement learning (OpenAI Gym). **Integration**: Works seamlessly with cloud AI services (AWS SageMaker, Google AI Platform, Azure ML) and big data tools (Apache Spark).'
      ]
      const responseIndex = (questionCount + timeOfDay) % aiPythonResponses.length
      return {
        answer: aiPythonResponses[responseIndex],
        confidence: 0.97,
        category: 'ai_programming',
        variation: responseIndex + 1
      }
    }
    
    // General Python responses with variation
    const pythonResponses = [
      'Python is a high-level, interpreted programming language renowned for its simplicity and readability. Created by Guido van Rossum in 1991, Python follows the philosophy "simple is better than complex." **Key features**: clean syntax with meaningful indentation, object-oriented and functional programming support, extensive standard library, and cross-platform compatibility. **Popular applications**: web development (Django, Flask), data science (Pandas, NumPy), automation scripting, artificial intelligence, scientific computing, and game development. Python\'s package manager pip provides access to 400,000+ packages. It\'s beginner-friendly yet powerful enough for complex enterprise applications used by Google, Instagram, Spotify, and NASA.',
      '**Python: The Swiss Army Knife of Programming** - it\'s designed for human readability and developer productivity. **What makes Python special**: No semicolons or curly braces, code that reads like English, and "one obvious way to do it" philosophy. **Versatility showcase**: Build websites (Django powers Instagram), analyze data (Pandas processes Netflix viewing data), automate tasks (automate boring stuff), create AI (TensorFlow powers Google Translate), and even control hardware (Raspberry Pi). **Learning advantage**: Python teaches good programming habits through forced clean code structure. **Industry usage**: Dropbox (desktop client), Reddit (backend), YouTube (original version), and Quora (entire platform) are built with Python.',
      'Python\'s rise to popularity isn\'t accidental - it solves real problems elegantly. **The Python Way**: Write less code, read it easily, maintain it forever. **Syntax beauty**: Compare "Hello World" - Python needs 1 line, Java needs 5+ lines. **Real-world power**: Instagram handles 400 million users with Python/Django, Spotify processes 30 billion hours of music with Python analytics. **Developer happiness**: Stack Overflow 2023 survey ranks Python as #3 most loved language. **Career perspective**: Python developers are in high demand - it\'s the #2 most popular language on GitHub and fastest-growing in job postings. **Ecosystem strength**: 400k+ packages on PyPI, from web frameworks to space mission software (NASA uses Python for Mars rover control).'
    ]
    const responseIndex = (questionCount + sessionId.charCodeAt(0)) % pythonResponses.length
    return {
      answer: pythonResponses[responseIndex],
      confidence: 0.96,
      category: 'programming',
      variation: responseIndex + 1
    }
  }

  // AI/ML Topics - Deeper explanations
  if (lowerQ.includes('machine learning') || lowerQ.includes('ml')) {
    if (lowerQ.includes('how') && lowerQ.includes('work')) {
      return {
        answer: 'Machine Learning works through a systematic process: **1. Data Collection** - gathering relevant datasets, **2. Data Preprocessing** - cleaning and preparing data, **3. Model Selection** - choosing appropriate algorithms (linear regression, decision trees, neural networks), **4. Training** - feeding data to the algorithm to learn patterns, **5. Validation** - testing model accuracy with new data, **6. Deployment** - implementing the model in real applications. The algorithm identifies patterns, relationships, and trends in data to make predictions. For example, email spam detection learns from millions of emails labeled as spam/not spam, then predicts if new emails are spam based on learned patterns like keywords, sender patterns, and content structure.',
        confidence: 0.98,
        category: 'ml_process'
      }
    }
    return {
      answer: 'Machine Learning (ML) is a branch of artificial intelligence that enables computers to learn and improve from experience without explicit programming. **Three main types**: Supervised learning (learns from labeled examples like email classification), Unsupervised learning (finds hidden patterns in unlabeled data like customer segmentation), and Reinforcement learning (learns through trial and error like game playing). **Common algorithms**: Linear/Logistic regression, Decision trees, Random forests, Support Vector Machines, and Neural networks. **Real-world applications**: recommendation systems (Netflix, Amazon), image recognition (photo tagging), natural language processing (translation), autonomous vehicles, medical diagnosis, and fraud detection. ML powers modern AI applications we use daily.',
      confidence: 0.97,
      category: 'ai_ml'
    }
  }

  // Web Technologies - Detailed explanations
  if (lowerQ.includes('react')) {
    if (lowerQ.includes('how') && lowerQ.includes('work')) {
      return {
        answer: 'React works through a **component-based architecture** and **virtual DOM**: **1. Components** - React apps are built from reusable components (functions or classes) that return JSX (JavaScript XML), **2. Virtual DOM** - React creates an in-memory virtual representation of the real DOM for efficient updates, **3. State Management** - Components maintain state (data) and re-render when state changes, **4. Props** - Data flows down from parent to child components via props, **5. Reconciliation** - React compares virtual DOM with real DOM and updates only changed elements. **Example**: When you click a like button, React updates the component state, creates new virtual DOM, compares differences, and updates only the like counter in the real DOM, making it fast and efficient.',
        confidence: 0.96,
        category: 'react_mechanics'
      }
    }
    return {
      answer: 'React is a powerful JavaScript library for building user interfaces, developed by Facebook in 2013. **Core concepts**: Component-based architecture for reusable UI pieces, JSX syntax for writing HTML-like code in JavaScript, Virtual DOM for efficient rendering, and unidirectional data flow for predictable behavior. **Key features**: Hooks (useState, useEffect) for state management, Context API for global state, React Router for navigation, and extensive ecosystem. **Advantages**: Fast rendering, large community, excellent developer tools, mobile development with React Native, and strong job market. **Popular with**: Facebook, Netflix, Airbnb, Instagram, WhatsApp. React makes building interactive, dynamic web applications more manageable and maintainable.',
      confidence: 0.95,
      category: 'web_tech'
    }
  }

  // Docker - Comprehensive explanation
  if (lowerQ.includes('docker')) {
    if (lowerQ.includes('how') || lowerQ.includes('work')) {
      return {
        answer: 'Docker works through **containerization technology**: **1. Images** - Read-only templates containing application code, runtime, libraries, and dependencies, **2. Containers** - Running instances of images that share the host OS kernel, **3. Dockerfile** - Text file with instructions to build custom images, **4. Docker Engine** - Core runtime that manages containers, **5. Registry** - Storage for Docker images (Docker Hub). **Process**: Developer writes Dockerfile → Docker builds image → Image runs as container → Container provides isolated environment. **Benefits**: Consistent deployment across environments ("works on my machine" problem solved), resource efficiency (lighter than VMs), rapid scaling, and simplified DevOps workflows.',
        confidence: 0.97,
        category: 'docker_process'
      }
    }
    return {
      answer: 'Docker is a revolutionary containerization platform that packages applications and dependencies into lightweight, portable containers. **Key components**: Docker Engine (runtime), Docker Images (application templates), Containers (running instances), and Docker Hub (image registry). **Advantages over VMs**: Containers share the host OS kernel making them faster to start and more resource-efficient. **Use cases**: Microservices deployment, CI/CD pipelines, application modernization, development environment consistency, and cloud migration. **Popular commands**: docker run, docker build, docker push/pull. **Industry adoption**: Used by Google, Microsoft, AWS, and most Fortune 500 companies for scalable, reliable application deployment.',
      confidence: 0.95,
      category: 'devops'
    }
  }

  // Databases - Enhanced responses
  if (lowerQ.includes('mongodb')) {
    return {
      answer: 'MongoDB is a leading NoSQL document database that stores data in flexible, JSON-like BSON documents instead of rigid table structures. **Key features**: Schema flexibility (add fields without migrations), horizontal scaling through sharding, replica sets for high availability, and rich query language with aggregation pipeline. **Advantages**: Faster development for changing requirements, natural object mapping for applications, excellent performance for read-heavy workloads, and built-in geospatial features. **Use cases**: Content management systems, real-time analytics, IoT data storage, product catalogs, and mobile app backends. **MongoDB Atlas** provides fully managed cloud database service. Popular with startups and enterprises like Facebook, Google, and Adobe for modern application development.',
      confidence: 0.94,
      category: 'database'
    }
  }

  // Handle follow-up questions based on context
  if (concepts.context.length > 0 && (lowerQ.includes('more') || lowerQ.includes('tell me more') || lowerQ.includes('explain further'))) {
    const lastTopic = concepts.context[concepts.context.length - 1]?.metadata?.category
    if (lastTopic === 'cloud_services') {
      return {
        answer: 'AWS offers several key service categories: **Compute** (EC2 instances, Lambda serverless, ECS containers), **Storage** (S3 object storage, EBS block storage, EFS file storage), **Database** (RDS relational, DynamoDB NoSQL, Redshift data warehouse), **Networking** (VPC, CloudFront CDN, Route 53 DNS), **Security** (IAM, KMS encryption, Shield DDoS protection), and **AI/ML** (SageMaker, Rekognition, Comprehend). AWS also provides **DevOps tools** like CodeCommit, CodeBuild, CodeDeploy for CI/CD pipelines. The platform supports virtually any workload from simple websites to complex enterprise applications with 99.99% uptime SLA.',
        confidence: 0.96,
        category: 'cloud_services_detailed'
      }
    }
  }

  // Handle specific technical questions
  if (lowerQ.includes('api') && lowerQ.includes('rest')) {
    return {
      answer: 'REST (Representational State Transfer) APIs are architectural principles for designing web services that use HTTP methods for communication. **Core principles**: Stateless communication (each request contains all needed information), Client-server separation, Uniform interface using standard HTTP methods (GET for reading, POST for creating, PUT for updating, DELETE for removing), and Resource-based URLs (/users/123). **Key features**: JSON data format, HTTP status codes (200 OK, 404 Not Found, 500 Error), and cacheable responses. **Benefits**: Simple to understand, scalable, platform-independent, and widely supported. REST APIs power most modern web and mobile applications, enabling integration between different systems and services.',
      confidence: 0.95,
      category: 'api_tech'
    }
  }

  // Kubernetes explanation
  if (lowerQ.includes('kubernetes') || lowerQ.includes('k8s')) {
    return {
      answer: 'Kubernetes (K8s) is the leading container orchestration platform that automates deployment, scaling, and management of containerized applications across clusters of machines. **Core concepts**: Pods (smallest deployable units), Services (networking abstractions), Deployments (manage replica sets), and Namespaces (resource isolation). **Key features**: Automatic scaling based on CPU/memory usage, self-healing (restarts failed containers), rolling updates with zero downtime, service discovery, and load balancing. **Benefits**: Infrastructure abstraction, improved resource utilization, simplified microservices management, and cloud portability. **Use cases**: Microservices architecture, CI/CD automation, hybrid cloud deployment, and large-scale application management. Originally developed by Google, now maintained by CNCF.',
      confidence: 0.96,
      category: 'devops'
    }
  }

  // Advanced AI topics
  if (lowerQ.includes('neural network') || lowerQ.includes('deep learning')) {
    return {
      answer: 'Neural Networks are computing systems inspired by biological neural networks, consisting of interconnected nodes (neurons) organized in layers. **Structure**: Input layer (receives data), hidden layers (process information), and output layer (produces results). **Deep Learning** uses multiple hidden layers (hence "deep") to learn complex patterns. **Key concepts**: Weights and biases (learnable parameters), activation functions (introduce non-linearity), backpropagation (learning algorithm), and gradient descent (optimization). **Applications**: Image recognition (CNNs), natural language processing (RNNs, Transformers), speech recognition, and autonomous vehicles. **Popular frameworks**: TensorFlow, PyTorch, Keras. Deep learning powers modern AI breakthroughs like GPT, DALL-E, and self-driving cars.',
      confidence: 0.97,
      category: 'deep_learning'
    }
  }

  // Default intelligent response with suggestions
  const questionTypes = {
    'what is': 'I can explain concepts about',
    'how does': 'I can describe how things work for',
    'difference between': 'I can compare and contrast',
    'best practices': 'I can provide guidance on',
    'tutorial': 'I can provide step-by-step guidance for'
  }

  return {
    answer: `I understand you're asking: "${question}". While I have comprehensive knowledge across technology domains, I'd like to provide you with the most relevant information. I can help with detailed explanations about **Cloud Platforms** (AWS, Azure, Google Cloud), **Programming Languages** (Python, JavaScript, Java), **AI/ML Technologies** (Machine Learning, Neural Networks, Data Science), **Web Development** (React, Node.js, APIs), **Databases** (MongoDB, SQL, NoSQL), **DevOps Tools** (Docker, Kubernetes, CI/CD), and **Software Architecture** (Microservices, REST APIs). Could you rephrase your question or ask about any of these specific areas? For example: "How does React work?" or "What are the benefits of Docker?"`,
    confidence: 0.80,
    category: 'intelligent_fallback'
  }
}

// Mock data for demonstration
const mockProjects = [
  {
    id: '1',
    title: 'AI Chatbot Assistant',
    description: 'A conversational AI assistant built with modern NLP techniques.',
    category: 'chatbot',
    status: 'completed',
    technologies: ['React', 'Python', 'TensorFlow', 'FastAPI'],
    demoUrl: 'https://example.com/demo',
    githubUrl: 'https://github.com/example/chatbot',
    imageUrl: '/api/placeholder/400/250',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Image Recognition System',
    description: 'Computer vision system for object detection and classification.',
    category: 'computer-vision',
    status: 'in-progress',
    technologies: ['PyTorch', 'OpenCV', 'Flask', 'Docker'],
    demoUrl: '',
    githubUrl: 'https://github.com/example/image-recognition',
    imageUrl: '/api/placeholder/400/250',
    createdAt: '2024-02-01T14:30:00Z'
  }
]

// Mock user data
const mockUser = {
  id: 'user1',
  username: 'Demo User',
  email: 'demo@example.com'
}

// Mock API functions
const api = {
  // Auth endpoints
  auth: {
    login: async (email, password) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (email === 'demo@example.com' && password === 'demo123') {
        return {
          data: {
            success: true,
            user: mockUser,
            token: 'mock-jwt-token',
            message: 'Login successful'
          }
        }
      } else {
        throw new Error('Invalid credentials')
      }
    },
    register: async (username, email, password) => {
      await new Promise(resolve => setTimeout(resolve, 1000))
      return {
        data: {
          success: true,
          user: { ...mockUser, username, email },
          token: 'mock-jwt-token',
          message: 'Registration successful'
        }
      }
    },
    me: async () => {
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        data: {
          user: mockUser
        }
      }
    }
  },
  
  // Project endpoints
  projects: {
    getAll: async () => {
      await new Promise(resolve => setTimeout(resolve, 800))
      return {
        data: {
          data: mockProjects
        }
      }
    },
    create: async (projectData) => {
      await new Promise(resolve => setTimeout(resolve, 1000))
      const newProject = {
        ...projectData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      }
      mockProjects.push(newProject)
      return {
        data: {
          data: newProject
        }
      }
    },
    delete: async (id) => {
      await new Promise(resolve => setTimeout(resolve, 500))
      const index = mockProjects.findIndex(p => p.id === id)
      if (index > -1) {
        mockProjects.splice(index, 1)
      }
      return { data: { success: true } }
    }
  },
  
  // Health endpoint
  health: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return {
      data: {
        status: 'healthy',
        services: {
          server: 'running',
          database: 'running'
        }
      }
    }
  },
  
  // Contact endpoint
  contact: async (contactData) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    return {
      data: {
        success: true,
        message: 'Thank you for your message! We\'ll get back to you soon.'
      }
    }
  },
  
  // AI Question endpoint (simulating Flowise API)
  // AI Question endpoint with real Flowise integration
  // Falls back to mock responses if Flowise is not configured
  askAI: async (question, options = {}) => {
    const startTime = Date.now()
    
    try {
      // Try real Flowise API first
      if (FLOWISE_CONFIG.chatflowId && FLOWISE_CONFIG.apiUrl) {
        const flowiseResponse = await callFlowiseAPI(question, options)
        const processingTime = ((Date.now() - startTime) / 1000).toFixed(1) + 's'
        
        return {
          data: {
            answer: flowiseResponse.text || flowiseResponse.answer || flowiseResponse.result || 'No response received from Flowise',
            confidence: 0.95,
            processingTime: processingTime,
            source: 'Flowise AI',
            chatId: options.chatId || `chat_${Date.now()}`,
            metadata: {
              isRealAPI: true,
              flowiseData: flowiseResponse,
              model: flowiseResponse.model || 'Unknown',
              tokens: flowiseResponse.tokens || null
            }
          }
        }
      }
    } catch (error) {
      console.warn('⚠️ Flowise API failed, falling back to mock response:', error.message)
      
      // If real API fails, use enhanced mock response
      if (FLOWISE_CONFIG.debugMode) {
        console.log('🤖 Using mock AI response for question:', question)
      }
    }
    
    // Enhanced mock responses with session context (fallback)
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200))
    const processingTime = ((Date.now() - startTime) / 1000).toFixed(1) + 's'
    
    // Create enhanced session data for better context
    const sessionData = {
      chatId: options.chatId || `mock_chat_${Date.now()}`,
      timestamp: Date.now(),
      questionCount: (options.conversationHistory?.length || 0) + 1
    }
    
    const mockResponse = generateIntelligentResponse(question, options.conversationHistory || [], sessionData)
    
    return {
      data: {
        answer: mockResponse.answer,
        confidence: mockResponse.confidence,
        processingTime: processingTime,
        source: 'Enhanced AI (Demo Mode)',
        chatId: sessionData.chatId,
        metadata: {
          isRealAPI: false,
          category: mockResponse.category,
          variation: mockResponse.variation,
          fallbackReason: 'Flowise not configured or unavailable',
          sessionContext: sessionData
        }
      }
    }
  },

  // Test Flowise connection
  testFlowiseConnection: async () => {
    if (!FLOWISE_CONFIG.apiUrl) {
      return { success: false, error: 'No Flowise URL configured' }
    }

    try {
      const response = await fetch(`${FLOWISE_CONFIG.apiUrl}/api/v1/chatflows`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(FLOWISE_CONFIG.apiKey && { 'Authorization': `Bearer ${FLOWISE_CONFIG.apiKey}` })
        }
      })

      if (response.ok) {
        const chatflows = await response.json()
        return { 
          success: true, 
          chatflows: chatflows,
          connectedUrl: FLOWISE_CONFIG.apiUrl
        }
      } else {
        return { success: false, error: `HTTP ${response.status}: ${response.statusText}` }
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}

export default api