# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
cd ai-module
pip install opencv-python mediapipe numpy
cd ../..
```

**Frontend:**
```bash
cd frontend
npm install
cd ..
```

### 2. Start MongoDB
```bash
mongod
```

### 3. Start Backend (New Terminal)
```bash
cd backend
npm start
```

### 4. Seed Complete Database (Sample Data)
```bash
cd backend
node seedAll.js
```
This creates:
- 1 Admin user
- 6 Sample athletes
- 10 Fitness tests
- 20+ Test results with AI analysis

### 5. Start Frontend (New Terminal)
```bash
cd frontend
npm start
```

### 6. Access Application
Browser will open automatically at: http://localhost:3000

## 🎯 First Steps

**Option 1: Use Sample Data (Recommended)**
1. **Login** with sample athlete:
   - Email: `rahul.kumar@example.com`
   - Password: `athlete123`
2. View **Dashboard** with existing test results
3. See **AI analysis** and scores
4. Upload new test videos

**Option 2: Create New Account**
1. **Register** as a new athlete
2. **Login** with your credentials
3. Go to **Dashboard**
4. Select a **fitness test**
5. **Upload a video**
6. View **AI analysis results**

## 👨‍💼 Admin Access

To create an admin account:

1. Register normally
2. Open MongoDB Compass or shell
3. Update user role:
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```
4. Login again to access admin dashboard

## 📹 Sample Video Requirements

- Format: MP4, AVI, MOV, MKV, WebM
- Size: Max 100MB
- Resolution: 720p or higher
- Duration: 10 seconds to 5 minutes
- Content: Full body visible, clear lighting

## 🔧 Common Commands

**Check if services are running:**
```bash
# MongoDB
mongo --eval "db.version()"

# Backend
curl http://localhost:5000/api/health

# Frontend
curl http://localhost:3000
```

**Restart services:**
```bash
# Stop with Ctrl+C, then restart
cd backend && npm start
cd frontend && npm start
```

## 📚 Documentation

- Full Setup: `/docs/SETUP.md`
- Architecture: `/docs/architecture.md`
- Dataset Info: `/docs/dataset.md`
- Main README: `/README.md`

## ⚡ Tech Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **AI/ML**: Python, OpenCV, MediaPipe
- **Auth**: JWT, bcrypt

## 🎓 Smart India Hackathon 2024

This project addresses the challenge of democratizing sports talent assessment across India by enabling athletes from remote areas to perform standardized fitness tests and receive AI-powered performance analysis.

**Problem Statement**: Help Sports Authority of India (SAI) identify athletic talent from across the country using video-based AI assessment.

**Solution**: Full-stack web platform with 10 standardized fitness tests, automated AI analysis, and admin review system.

---

**Ready to discover India's next sports champions! 🏆**
