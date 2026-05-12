# AI-Powered Sports Talent Assessment Platform

A full-stack web application for democratizing sports talent assessment across India, built for the Smart India Hackathon.

## Overview

This platform enables athletes from remote areas to perform standardized fitness tests, upload videos, and receive AI-powered performance analysis to help the Sports Authority of India (SAI) identify talent nationwide.

## Features

- **Athlete Portal**: Registration, login, profile management, video upload
- **AI Analysis**: Automated performance evaluation using OpenCV and MediaPipe
- **Admin Dashboard**: Officials can review athletes, videos, and AI results
- **10 Fitness Tests**: Height, Weight, Flexibility, Jumps, Throws, Sprints, Agility, Core Strength, Endurance
- **Cheat Detection**: Validates proper form and detects video manipulation

## Tech Stack

**Frontend**: React.js, React Router, Axios, Tailwind CSS  
**Backend**: Node.js, Express.js, MongoDB, Mongoose  
**AI/ML**: Python, OpenCV, MediaPipe, NumPy  
**Auth**: JWT  
**File Upload**: Multer

## Project Structure

```
ai-sports-platform/
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── ai-module/
│   ├── config/
│   ├── uploads/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   └── utils/
│   ├── public/
│   └── package.json
└── docs/
```

## Prerequisites

- Node.js (v16+)
- Python (v3.8+)
- MongoDB (local or Atlas)
- VS Code

## Installation

### 1. Clone and Setup

```bash
cd ai-sports-platform
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sports-platform
JWT_SECRET=your_jwt_secret_key_here
PYTHON_PATH=python
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Python AI Module Setup

```bash
cd backend/ai-module
pip install opencv-python mediapipe numpy
```

## Running the Application

### Start MongoDB
```bash
mongod
```

### Start Backend (Terminal 1)
```bash
cd backend
npm start
```

### Start Frontend (Terminal 2)
```bash
cd frontend
npm start
```

The application will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new athlete
- `POST /api/auth/login` - Login

### Tests
- `GET /api/tests` - Get all fitness tests
- `POST /api/upload/video` - Upload test video
- `GET /api/results/:userId` - Get user results

### Admin
- `GET /api/admin/athletes` - Get all athletes
- `GET /api/admin/results` - Get all test results

## Fitness Tests Supported

1. Height Measurement
2. Weight Measurement
3. Sit and Reach (Flexibility)
4. Standing Vertical Jump
5. Standing Broad Jump
6. Medicine Ball Throw
7. 30m Sprint
8. 4×10m Shuttle Run
9. Sit-Ups
10. Endurance Run (800m/1.6km)

## AI Capabilities

- **Pose Detection**: MediaPipe body landmark tracking
- **Rep Counting**: Automated sit-up and exercise counting
- **Jump Analysis**: Height and distance estimation
- **Motion Validation**: Ensures proper form
- **Cheat Detection**: Identifies invalid movements

## Default Admin Credentials

```
Email: admin@sai.gov.in
Password: admin123
```

## Development

### VS Code Extensions Recommended
- ESLint
- Prettier
- Python
- MongoDB for VS Code

## Deployment

- Frontend: Vercel/Netlify
- Backend: Heroku/AWS/DigitalOcean
- Database: MongoDB Atlas
- AI Module: Docker container

## License

MIT License - Built for Smart India Hackathon 2024

## Contributors

Sports Authority of India (SAI) Talent Assessment Team
