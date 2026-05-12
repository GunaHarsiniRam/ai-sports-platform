# System Architecture

## Overview
The AI-Powered Sports Talent Assessment Platform is a full-stack web application designed to democratize sports talent discovery across India.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Home   │  │  Login   │  │Dashboard │  │  Admin   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API Service Layer (Axios)                │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   Backend (Node.js/Express)                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Auth   │  │  Tests   │  │  Upload  │  │  Admin   │   │
│  │  Routes  │  │  Routes  │  │  Routes  │  │  Routes  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Controllers & Middleware                 │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
           │                              │
           │ Mongoose                     │ Child Process
           ▼                              ▼
┌─────────────────────┐      ┌──────────────────────────────┐
│   MongoDB Database  │      │   AI Module (Python)         │
│                     │      │  ┌────────────────────────┐  │
│  ┌──────────────┐  │      │  │  situp_counter.py      │  │
│  │    Users     │  │      │  │  jump_detector.py      │  │
│  │    Tests     │  │      │  │  run_tracker.py        │  │
│  │ TestResults  │  │      │  │  general_analyzer.py   │  │
│  └──────────────┘  │      │  └────────────────────────┘  │
└─────────────────────┘      │                              │
                             │  OpenCV + MediaPipe          │
                             └──────────────────────────────┘
```

## Technology Stack

### Frontend
- **React 18**: UI framework
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Context API**: State management

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **Mongoose**: MongoDB ODM
- **Multer**: File upload handling
- **JWT**: Authentication
- **bcryptjs**: Password hashing

### Database
- **MongoDB**: NoSQL database
- Collections: Users, Tests, TestResults

### AI/ML
- **Python 3.8+**: Programming language
- **OpenCV**: Computer vision
- **MediaPipe**: Pose detection
- **NumPy**: Numerical computing

## System Components

### 1. Authentication System
- JWT-based authentication
- Role-based access control (athlete/admin)
- Secure password hashing
- Session management

### 2. Test Management
- 10 standardized fitness tests
- Test metadata and instructions
- Category-based organization
- AI enablement flags

### 3. Video Upload & Processing
- Multer-based file upload
- Video validation (format, size)
- Asynchronous AI processing
- Status tracking (pending/processing/completed)

### 4. AI Analysis Pipeline
1. Video uploaded by athlete
2. Backend stores video file
3. Python script spawned via child process
4. MediaPipe processes video frames
5. AI extracts performance metrics
6. Results stored in database
7. Status updated to completed

### 5. Admin Dashboard
- Athlete management
- Result review and approval
- Statistics and analytics
- Status updates

### 6. Athlete Portal
- Test selection
- Video upload
- Result viewing
- Performance tracking

## Data Flow

### User Registration
```
User → Frontend → POST /api/auth/register → Backend → MongoDB
```

### Video Upload & Analysis
```
User → Upload Video → Backend (Multer) → File System
                    ↓
              Spawn Python Process
                    ↓
              AI Analysis (MediaPipe)
                    ↓
              Extract Metrics
                    ↓
              Update Database
                    ↓
              Return Results → Frontend
```

### Admin Review
```
Admin → Dashboard → GET /api/admin/results → Backend → MongoDB
                                                ↓
                                          Filter & Sort
                                                ↓
                                          Return Data
```

## Security Features

### Authentication
- JWT tokens with expiration
- Password hashing with bcrypt
- Protected routes
- Role-based authorization

### File Upload
- File type validation
- Size limits (100MB)
- Secure file naming
- Path sanitization

### API Security
- CORS configuration
- Request validation
- Error handling
- Rate limiting (recommended for production)

## Scalability Considerations

### Horizontal Scaling
- Stateless backend design
- JWT-based authentication
- Separate AI processing service

### Performance Optimization
- Video compression
- Lazy loading
- Pagination for large datasets
- Caching strategies

### Future Enhancements
- Redis for caching
- Message queue for AI processing (RabbitMQ/Bull)
- CDN for video delivery
- Microservices architecture
- Docker containerization
- Kubernetes orchestration

## Deployment Architecture

### Development
- Local MongoDB
- Node.js dev server
- React dev server
- Python virtual environment

### Production
- **Frontend**: Vercel/Netlify
- **Backend**: Heroku/AWS EC2/DigitalOcean
- **Database**: MongoDB Atlas
- **AI Module**: Docker container
- **File Storage**: AWS S3/CloudFlare R2
- **CDN**: CloudFlare

## API Endpoints

### Authentication
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile
- PUT /api/auth/profile

### Tests
- GET /api/tests
- GET /api/tests/:id
- POST /api/tests/seed

### Upload
- POST /api/upload/video
- GET /api/upload/status/:id

### Results
- GET /api/results
- GET /api/results/:id
- GET /api/results/leaderboard

### Admin
- GET /api/admin/athletes
- GET /api/admin/results
- PUT /api/admin/results/:id
- GET /api/admin/statistics

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  password: String (hashed),
  role: String (athlete/admin),
  profile: {
    age: Number,
    gender: String,
    height: Number,
    weight: Number,
    location: String,
    state: String,
    phone: String
  },
  createdAt: Date
}
```

### Tests Collection
```javascript
{
  _id: ObjectId,
  name: String,
  category: String,
  description: String,
  instructions: [String],
  videoRequired: Boolean,
  unit: String,
  aiEnabled: Boolean,
  createdAt: Date
}
```

### TestResults Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  testId: ObjectId (ref: Test),
  videoPath: String,
  score: Number,
  metrics: {
    repetitions: Number,
    distance: Number,
    time: Number,
    height: Number,
    accuracy: Number
  },
  aiAnalysis: {
    processed: Boolean,
    confidence: Number,
    detectedIssues: [String],
    frameCount: Number,
    validPose: Boolean
  },
  status: String,
  adminNotes: String,
  createdAt: Date
}
```

## Error Handling

### Frontend
- Try-catch blocks for API calls
- User-friendly error messages
- Loading states
- Fallback UI

### Backend
- Global error handler
- Validation middleware
- HTTP status codes
- Detailed error logging

### AI Module
- Exception handling
- JSON output format
- Error status codes
- Fallback to manual review
