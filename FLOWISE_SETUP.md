# Flowise Integration Guide for Interactive AI Demo

This comprehensive guide will help you set up Flowise AI to power the **Interactive AI Demo** in your AI/ML Showcase Platform.

## 🚀 Quick Start

### Option 1: Docker Setup (Recommended)

1. **Pull and run Flowise Docker container:**
   ```bash
   docker run -d --name flowise -p 3000:3000 flowiseai/flowise
   ```

2. **Access Flowise UI:**
   - Open http://localhost:3000
   - Create your first chatflow

### Option 2: Local Installation

1. **Install Flowise globally:**
   ```bash
   npm install -g flowise
   ```

2. **Start Flowise:**
   ```bash
   npx flowise start
   ```

3. **Access at http://localhost:3000**

## 🛠️ Configuration for Interactive Demo

### Step 1: Create a Chatflow for Q&A

1. Go to http://localhost:3000
2. Click "Add New Chatflow"
3. **For the Interactive Demo, use this recommended setup:**
   - **LLM Node**: OpenAI GPT-3.5-turbo (best results) or Ollama (free local)
   - **Memory**: Buffer Memory (for conversation context)
   - **Chain**: ConversationChain
   - **System Message**: Enhanced prompt (see Step 2)

### Recommended Flow Structure:
```
[LLM Node] → [Buffer Memory] → [Conversation Chain] → [Output]
```

### Step 2: Configure Your LLM with Enhanced System Prompt

#### Option A: OpenAI (Best Results)
```json
{
  "model": "gpt-3.5-turbo",
  "temperature": 0.7,
  "maxTokens": 2000,
  "systemMessage": "You are an expert AI assistant with comprehensive knowledge across technology, programming, cloud services, and artificial intelligence. Provide detailed, accurate, and practical responses. When asked about AWS, explain it comprehensively including key services. For programming questions, include examples when helpful. Always be conversational but professional."
}
```

#### Option B: Ollama (Free Local)
```bash
# First install Ollama and pull a model
ollama pull llama2
# or for better performance:
ollama pull llama2:13b
```

```json
{
  "baseUrl": "http://localhost:11434",
  "model": "llama2",
  "temperature": 0.7
}
```

### Step 3: Add Memory Configuration

1. Add a **Buffer Memory** node
2. Set memory key to "chat_history"
3. Connect: LLM → Memory → Chain

### Step 4: Get Your Chatflow ID

1. Save your chatflow
2. Copy the Chatflow ID from the URL
3. Example: `12345678-1234-1234-1234-123456789abc`

### Step 5: Update Environment Variables

Edit `client/.env`:
```env
# Flowise Configuration for Interactive Demo
VITE_FLOWISE_API_URL=http://localhost:3000
VITE_FLOWISE_CHATFLOW_ID=your_chatflow_id_here
VITE_FLOWISE_API_KEY=
VITE_DEBUG_MODE=true
```

## 🧪 Testing the Integration

### Test 1: Direct API Test

```bash
curl -X POST http://localhost:3000/api/v1/prediction/YOUR_CHATFLOW_ID \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is AWS?",
    "chatId": "test-demo-123"
  }'
```

### Expected Response for AWS Question:
```json
{
  "text": "Amazon Web Services (AWS) is a comprehensive cloud computing platform provided by Amazon. It offers over 200 fully featured services including computing power (EC2), storage (S3), databases (RDS), networking, analytics, machine learning, and artificial intelligence...",
  "chatId": "test-demo-123"
}
```

### Test 2: Using the Interactive Demo

1. Start your React application: `npm run dev`
2. Navigate to `/ai-demo`
3. Check the connection status (should show "Flowise Connected")
4. Try these test questions:
   - "What is AWS?"
   - "Explain machine learning"
   - "How does React work?"
   - "What is Docker?"

## 🔧 Advanced Configuration

### Enhanced System Prompt for Better Responses

Use this comprehensive system prompt for optimal results:

```
You are an expert AI assistant specializing in technology, programming, cloud services, and artificial intelligence. 

Instructions:
- Provide detailed, accurate, and helpful responses (3-4 sentences minimum)
- Use real-world examples when explaining technical concepts
- Be conversational but professional
- For AWS questions: explain comprehensively including services like EC2, S3, Lambda, RDS, etc.
- For programming: include practical examples and use cases
- For AI/ML: explain both theory and practical applications

Knowledge areas you excel in:
- Cloud platforms (AWS, Azure, Google Cloud)
- Programming languages (Python, JavaScript, etc.)
- AI/ML concepts and frameworks
- Web technologies (React, Node.js, databases)
- DevOps tools (Docker, Kubernetes)
```

### Memory Configuration for Context

1. **Buffer Memory Settings:**
   - Memory Key: `chat_history`
   - Human Prefix: `User`
   - AI Prefix: `Assistant`

2. **For longer conversations:**
   - Use Summary Memory for cost optimization
   - Set max token limit to 4000

### API Authentication (Optional)

If you want to secure your Flowise instance:

```bash
# Set these environment variables when starting Flowise
FLOWISE_USERNAME=admin
FLOWISE_PASSWORD=your_secure_password
```

## 🚨 Troubleshooting

### Common Issues & Solutions

1. **"Connection Status: Offline"**
   - Ensure Flowise is running on port 3000
   - Check if Docker container is active: `docker ps`
   - Verify firewall settings

2. **"Chatflow Not Found"**
   - Double-check the chatflow ID in `.env`
   - Ensure the chatflow is saved and published

3. **Generic responses instead of specific answers**
   - Update your system prompt (see Enhanced System Prompt above)
   - Increase max tokens to 2000+
   - Lower temperature to 0.7 for more focused responses

4. **CORS Issues (Development)**
   - Flowise handles CORS automatically
   - If issues persist, ensure proper headers in requests

### Debug Mode

Enable debug mode to see detailed logs:
```env
VITE_DEBUG_MODE=true
```

This will log:
- API requests and responses
- Connection status changes
- Fallback activations

## 📊 Performance Tips

1. **For Best Response Quality:**
   - Use GPT-3.5-turbo or GPT-4
   - Set temperature to 0.7
   - Use max tokens of 2000+

2. **For Cost Optimization:**
   - Use Ollama locally (free)
   - Implement response caching
   - Use Summary Memory for long conversations

3. **For Production:**
   - Set up proper authentication
   - Monitor API usage and costs
   - Implement rate limiting

## 🔗 Useful Resources

- [Flowise Documentation](https://docs.flowiseai.com/)
- [Interactive Demo Examples](http://localhost:5177/ai-demo)
- [OpenAI API Pricing](https://openai.com/pricing)
- [Ollama Models](https://ollama.ai/library)

---

## 💡 Pro Tips for the Interactive Demo

1. **Start with these test questions:**
   - "What is AWS and how does it work?"
   - "Explain the difference between Python and JavaScript"
   - "How does machine learning work?"

2. **The demo automatically:**
   - Falls back to enhanced mock responses if Flowise is offline
   - Maintains conversation context
   - Shows processing time and confidence scores
   - Indicates whether responses are from real AI or demo mode

3. **For the best experience:**
   - Configure Flowise with OpenAI for production-quality responses
   - Use the enhanced system prompt provided above
   - Enable conversation memory for context awareness

*Need help? The demo works perfectly with mock responses even without Flowise setup!*