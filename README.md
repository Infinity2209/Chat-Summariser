# Chat Portal

A full-stack web application for chat management and conversation analysis. Users can have conversations, store chat histories, and query past conversations using intelligent search capabilities.

## Features

### Core Features
- **Real-time Chat**: Interactive conversations with intelligent responses
- **Conversation Management**: Store, organize, and archive chat sessions
- **Conversation Search**: Ask questions about past conversations
- **Smart Search**: Find conversations by meaning, not just keywords
- **Analysis**: Automatic summaries, key points, and insights extraction
- **Modern UI**: Clean, responsive chat interface built with React and Tailwind CSS

### Technical Features
- **RESTful API**: Django REST Framework backend
- **Authentication**: JWT-based user authentication
- **Database**: SQLite (easily configurable to PostgreSQL)
- **Intelligent Responses**: Advanced response system
- **Responsive Design**: Mobile-friendly interface

## Tech Stack

- **Backend**: Django REST Framework, Python
- **Frontend**: ReactJS with Tailwind CSS
- **Database**: SQLite (configured for PostgreSQL compatibility)
- **Intelligent Responses**: Advanced response system
- **Authentication**: JWT (JSON Web Tokens)

## Prerequisites

1. **Python 3.8+**
2. **Node.js 16+**

## Installation

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run migrations:
   ```bash
   python manage.py migrate
   ```

5. Create a superuser:
   ```bash
   python manage.py createsuperuser
   ```

6. Load sample data (optional):
   ```bash
   python manage.py loaddata sample_data
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

## Running the Application

1. **Start the backend server**:
   ```bash
   cd backend
   python manage.py runserver
   ```

2. **Start the frontend server** (in a new terminal):
   ```bash
   cd frontend
   npm start
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

## API Documentation

### Authentication
- `POST /api/token/`: Obtain JWT token
- `POST /api/token/refresh/`: Refresh JWT token

### Conversations
- `GET /api/conversations/`: List all conversations
- `POST /api/conversations/`: Create new conversation
- `GET /api/conversations/{id}/`: Get conversation details
- `POST /api/conversations/{id}/send_message/`: Send message in conversation
- `POST /api/conversations/{id}/end_conversation/`: End conversation and generate summary

### Query Past Conversations
- `POST /api/query/query_past/`: Query AI about past conversations

## Usage

1. **Register/Login**: Create an account or login
2. **Start Chat**: Click "New Conversation" to begin
3. **Chat**: Type messages and receive intelligent responses
4. **End Conversation**: Click "End Conversation" to generate summary
5. **Query Past**: Use the query interface to ask about previous conversations
6. **View History**: Browse past conversations in the sidebar

## Configuration

### Database
The application uses SQLite by default. To use PostgreSQL:

1. Install PostgreSQL
2. Update `settings.py`:
   ```python
   DATABASES = {
       'default': {
           'ENGINE': 'django.db.backends.postgresql',
           'NAME': 'your_db_name',
           'USER': 'your_db_user',
           'PASSWORD': 'your_db_password',
           'HOST': 'localhost',
           'PORT': '5432',
       }
   }
   ```

### LM Studio
Configure the LM Studio URL in `settings.py`:
```python
LM_STUDIO_URL = 'http://localhost:1234'
```

## Project Structure

```
chat-summariser/
├── backend/                          # Django backend application
│   ├── .gitignore                    # Python-specific ignore rules
│   ├── chat/                         # Main Django app
│   │   ├── __init__.py
│   │   ├── admin.py                  # Django admin configuration
│   │   ├── ai_module.py              # LM Studio AI integration
│   │   ├── apps.py                   # App configuration
│   │   ├── models.py                 # Database models (Conversation, Message)
│   │   ├── serializers.py            # DRF serializers
│   │   ├── tests.py                  # Unit tests
│   │   ├── urls.py                   # App URL patterns
│   │   └── views.py                  # API views and endpoints
│   ├── chatportal/                   # Django project settings
│   │   ├── __init__.py
│   │   ├── asgi.py                   # ASGI configuration
│   │   ├── settings.py               # Project settings
│   │   ├── urls.py                   # Main URL configuration
│   │   └── wsgi.py                   # WSGI configuration
│   ├── db.sqlite3                    # SQLite database
│   ├── manage.py                     # Django management script
│   ├── requirements.txt              # Python dependencies
│   └── sample_data.json              # Sample data for testing
├── frontend/                         # React frontend application
│   ├── .gitignore                    # Node.js-specific ignore rules
│   ├── package.json                  # Node.js dependencies and scripts
│   ├── package-lock.json             # Lock file for dependencies
│   ├── postcss.config.js             # PostCSS configuration
│   ├── tailwind.config.js            # Tailwind CSS configuration
│   ├── public/                       # Static assets
│   │   ├── favicon.ico
│   │   ├── index.html                # Main HTML template
│   │   ├── logo192.png
│   │   ├── logo512.png
│   │   ├── manifest.json             # PWA manifest
│   │   └── robots.txt
│   └── src/                          # React source code
│       ├── components/               # Reusable React components
│       │   ├── ChatInterface.js      # Main chat interface component
│       │   ├── ConversationsSidebar.js # Conversations list sidebar
│       │   ├── Header.js             # App header with navigation
│       │   └── QuerySection.js       # Query past conversations component
│       ├── App.css                   # App-specific styles
│       ├── App.js                    # Main App component
│       ├── App.test.js               # App component tests
│       ├── Login.js                  # Login component
│       ├── Signup.js                 # Signup component
│       ├── index.css                 # Global styles
│       ├── index.js                  # React app entry point
│       ├── logo.svg                  # App logo
│       ├── reportWebVitals.js        # Performance monitoring
│       └── setupTests.js             # Test configuration
├── db.sqlite3                        # Root level database (if used)
├── README.md                         # Project documentation
├── requirement.txt                   # Additional requirements (deprecated)
└── TODO.md                           # Project tasks and progress
```

## Screenshots

### Chat Interface
![Chat Interface](screenshots/chat-interface.png)

### Conversations Dashboard
![Conversations Dashboard](screenshots/conversations-dashboard.png)

### Conversation Intelligence
![Conversation Intelligence](screenshots/conversation-intelligence.png)

## Sample Data

The application includes sample conversation data for testing. Load it with:
```bash
python manage.py loaddata sample_data
```

Sample user credentials:
- Username: testuser
- Password: testpassword

## Development

### Running Tests
```bash
cd backend
python manage.py test
```

### Code Formatting
```bash
# Python
black .
isort .

# JavaScript
cd frontend
npm run format
```

## Deployment

### Backend Deployment
1. Set `DEBUG = False` in settings.py
2. Configure production database
3. Set up static files serving
4. Use a production WSGI server (gunicorn)

### Frontend Deployment
1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Serve the `build` directory with a web server

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request


## Assignment Implementation and Architecture

### Overview
This AI Chat Portal with Conversation Intelligence is a comprehensive full-stack web application developed as a technical assignment to demonstrate modern web development practices, AI integration, and scalable architecture design.

### Architecture

#### **Backend Architecture (Django REST Framework)**
- **MVC Pattern**: Django's Model-View-Controller architecture with RESTful API design
- **Database Layer**: SQLite with PostgreSQL compatibility, using Django ORM for data management
- **Authentication**: JWT-based authentication system with token refresh capabilities
- **API Design**: RESTful endpoints with proper HTTP status codes and error handling
- **AI Integration**: Modular AIModule class for LM Studio integration with conversation intelligence features

#### **Frontend Architecture (React)**
- **Component-Based Architecture**: Modular React components (Header, ConversationsSidebar, ChatInterface, QuerySection)
- **State Management**: React hooks for local state management with proper data flow
- **Responsive Design**: Tailwind CSS for mobile-first, responsive UI design
- **Real-time Updates**: Asynchronous API calls with loading states and error handling

#### **Key Features Implemented**
1. **User Authentication**: Secure JWT-based login/registration system
2. **Real-time Chat**: Interactive AI conversations with message persistence
3. **Conversation Management**: CRUD operations for chat sessions with status tracking
4. **AI-Powered Intelligence**: Conversation summarization and semantic search capabilities
5. **Modern UI/UX**: Glassmorphism design with smooth animations and transitions

#### **Technical Highlights**
- **Scalable Architecture**: Modular components and services for easy maintenance
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Performance**: Optimized API calls with token refresh and loading states
- **Security**: Proper authentication, input validation, and CORS configuration
- **Code Quality**: Clean, documented code following best practices

#### **Development Process**
- **Requirements Analysis**: Understanding user needs for AI chat and conversation intelligence
- **System Design**: Planning scalable architecture with clear separation of concerns
- **Implementation**: Iterative development with component-based frontend and RESTful backend
- **Testing**: Manual testing of all features with error scenario handling
- **Documentation**: Comprehensive README with setup instructions and API documentation

This implementation showcases proficiency in full-stack development, AI integration, modern JavaScript frameworks, and production-ready coding practices suitable for enterprise applications.

**Note**: This project is developed as part of a technical assignment. It demonstrates full-stack development skills with AI integration.
