# AI/ML Showcase Platform (Frontend Only)

A modern frontend application for showcasing AI/ML projects with interactive demos and user-friendly interface.

## Features

- **Modern Frontend**: React with Tailwind CSS for responsive design
- **Mock Authentication**: JWT-based demo authentication system
- **Project Showcase**: Display and manage AI/ML projects
- **Interactive Demos**: Live AI/ML use case demonstrations with simulated responses
- **Contact Forms**: Contact form with validation (demo mode)
- **Responsive Design**: Mobile-friendly interface

## Technology Stack

### Frontend
- React 18
- Vite (build tool)
- Tailwind CSS
- React Router DOM
- React Hot Toast
- Lucide React (icons)

### Mock API
- Simulated backend functionality
- Local storage for authentication
- Mock data for demonstrations

## Quick Start

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn
- Flowise (optional, for real AI integration)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AIMLassignment
   ```

2. **Install dependencies**
   ```bash
   npm run install-deps
   ```

3. **Configure Flowise (Optional)**
   
   For real AI integration, follow the [Flowise Setup Guide](./FLOWISE_SETUP.md):
   
   ```bash
   # Quick Flowise setup with Docker
   docker run -d --name flowise -p 3000:3000 flowiseai/flowise
   ```
   
   Then update `client/.env`:
   ```env
   VITE_FLOWISE_API_URL=http://localhost:3000
   VITE_FLOWISE_CHATFLOW_ID=your_chatflow_id
   ```

4. **Start the application**
   ```bash
   npm run dev
   ```

   This will start the frontend development server on port 5173.

### Individual Commands

- **Start development server**: `npm run dev`
- **Build for production**: `npm run build`
- **Preview production build**: `npm run preview`

## Demo Authentication

For demonstration purposes, you can use these credentials:
- **Email**: demo@example.com
- **Password**: demo123

Or register with any valid email format for demo purposes.

## Features Overview

### Pages
1. **Home**: Introduction to AI/ML and platform overview
2. **About**: Information about AI/ML technologies
3. **Use Cases**: Interactive AI/ML demonstrations with simulated responses
4. **Projects**: Browse and showcase AI/ML projects
5. **Contact**: Contact form with validation (demo mode)
6. **Authentication**: Login/Register pages (demo mode)
7. **Dashboard**: User project management (demo mode)

### Interactive Demos
- **Chatbot**: AI-powered conversational interface (simulated)
- **Recommendation System**: Personalized content suggestions (simulated)
- **Image Recognition**: Computer vision analysis (simulated)
- **AI Question Assistant**: Real-time Q&A with Flowise integration support

### AI Question Feature
The platform includes an interactive AI assistant that can:
- Answer questions about AI/ML, cloud services, programming, and technology
- Connect to real Flowise API for production AI responses
- Maintain conversation history within sessions
- Show connection status (Flowise Connected/Demo Mode)
- Support various knowledge domains:
  - Machine Learning & AI
  - Cloud Services (AWS, Azure, GCP)
  - Programming Languages (Python, JavaScript)
  - Web Technologies (React, Node.js)
  - Databases (MongoDB, SQL)
  - DevOps Tools (Docker, Kubernetes)

### Mock Features
- Demo authentication system
- Simulated API responses
- Local data storage
- Interactive UI components

## Development Guidelines

### Code Structure
- **Client**: React components, pages, contexts, utilities
- **Mock API**: Simulated backend functionality in `src/utils/api.js`
- **Styling**: Tailwind CSS utility classes

### State Management
- React Context for authentication (demo mode)
- Local state for component data
- Mock API calls with simulated delays

## Deployment

### Static Hosting
This is a frontend-only application that can be deployed to any static hosting service:

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `client/dist` directory** to your hosting service

### Recommended Platforms
- **Vercel**: Simple deployment with Git integration
- **Netlify**: Drag-and-drop deployment
- **GitHub Pages**: Free hosting for public repositories
- **Surge.sh**: Simple command-line deployment

### Environment Variables
No environment variables are required for the demo mode.

## Project Structure

```
AIMLassignment/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── contexts/       # React contexts (auth, etc.)
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   ├── utils/          # Utilities and mock API
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── public/             # Static assets
│   ├── package.json        # Frontend dependencies
│   └── vite.config.js      # Vite configuration
├── docker-compose.yml      # Docker configuration (frontend only)
├── Makefile               # Build and development commands
├── package.json           # Root package.json
└── README.md              # This file
```

## Mock API Documentation

The application uses a mock API system located in `client/src/utils/api.js` that simulates:

### Authentication
- User registration (demo)
- User login (demo)
- Session management

### Projects
- Project listing
- Project creation (demo)
- Project deletion (demo)

### Contact
- Contact form submission (demo)

### Health Check
- System status simulation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please open an issue in the repository.