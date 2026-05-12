# Setup Guide - AI Sports Platform

## Prerequisites Installation

### 1. Install Node.js
Download and install Node.js (v16 or higher) from https://nodejs.org/

Verify installation:
```bash
node --version
npm --version
```

### 2. Install MongoDB
Download and install MongoDB Community Server from https://www.mongodb.com/try/download/community

Start MongoDB:
```bash
mongod
```

### 3. Install Python
Download and install Python (v3.8 or higher) from https://www.python.org/downloads/

Verify installation:
```bash
python --version
pip --version
```

## Project Setup

### Step 1: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install Node.js dependencies
npm install

# Install Python dependencies
cd ai-module
pip install -r requirements.txt
cd ..

# Create .env file (already created, verify settings)
# Edit .env if needed for your MongoDB connection
```

### Step 2: Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file (already created, verify settings)
```

### Step 3: Database Initialization

```bash
# Make sure MongoDB is running
mongod

# The database will be created automatically on first run
# To seed test data, use the API endpoint after starting the server
```

## Running the Application

### Terminal 1: Start MongoDB
```bash
mongod
```

### Terminal 2: Start Backend Server
```bash
cd backend
npm start
```

Backend will run on: http://localhost:5000

### Terminal 3: Start Frontend
```bash
cd frontend
npm start
```

Frontend will open automatically at: http://localhost:3000

## Initial Setup Steps

### 1. Seed Test Data
Open your browser and navigate to:
```
http://localhost:5000/api/tests/seed
```

This will populate the database with the 10 fitness tests.

### 2. Create Admin Account
You can create an admin account by:

Option A: Register normally and manually update the database:
```javascript
// In MongoDB shell or Compass
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

Option B: Use the pre-configured admin credentials (if seeded):
- Email: admin@sai.gov.in
- Password: admin123

### 3. Register as Athlete
- Go to http://localhost:3000/register
- Fill in the registration form
- Login with your credentials

### 4. Test the System
1. Login as athlete
2. Go to Dashboard
3. Select a test
4. Upload a video (or use a sample video)
5. Wait for AI analysis
6. View results

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
Solution: Make sure MongoDB is running with `mongod` command

### Python Module Not Found
```
ModuleNotFoundError: No module named 'cv2'
```
Solution: Install Python dependencies
```bash
cd backend/ai-module
pip install -r requirements.txt
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
Solution: Kill the process using the port or change the port in .env

### CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
Solution: Make sure backend is running and CORS is enabled in server.js

### Video Upload Fails
- Check file size (max 100MB)
- Check file format (MP4, AVI, MOV, MKV, WebM)
- Check uploads/ directory exists in backend folder

## VS Code Setup

### Recommended Extensions
1. ESLint
2. Prettier - Code formatter
3. Python
4. MongoDB for VS Code
5. REST Client

### Open Project in VS Code
```bash
code ai-sports-platform
```

### VS Code Tasks
Create `.vscode/tasks.json` for quick commands:
```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Start Backend",
      "type": "shell",
      "command": "cd backend && npm start",
      "problemMatcher": []
    },
    {
      "label": "Start Frontend",
      "type": "shell",
      "command": "cd frontend && npm start",
      "problemMatcher": []
    }
  ]
}
```

## Testing the AI Module

### Test Python Scripts Directly
```bash
cd backend/ai-module

# Test sit-up counter
python situp_counter.py path/to/video.mp4

# Test jump detector
python jump_detector.py path/to/video.mp4

# Test run tracker
python run_tracker.py path/to/video.mp4
```

## Production Deployment

### Environment Variables
Update .env files for production:

Backend .env:
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sports-platform
JWT_SECRET=your-super-secret-production-key
PYTHON_PATH=python3
NODE_ENV=production
```

Frontend .env:
```
REACT_APP_API_URL=https://your-backend-domain.com/api
```

### Build Frontend
```bash
cd frontend
npm run build
```

### Deploy Backend
- Use Heroku, AWS, or DigitalOcean
- Set environment variables
- Deploy code
- Run migrations if needed

### Deploy Frontend
- Use Vercel or Netlify
- Connect GitHub repository
- Set environment variables
- Deploy

## Support

For issues or questions:
1. Check the documentation in /docs
2. Review error logs
3. Check MongoDB connection
4. Verify all dependencies are installed

## Next Steps

1. ✅ Install prerequisites
2. ✅ Setup backend and frontend
3. ✅ Start all services
4. ✅ Seed test data
5. ✅ Create admin account
6. ✅ Register as athlete
7. ✅ Upload test video
8. ✅ View AI analysis results
9. ✅ Explore admin dashboard

Congratulations! Your AI-Powered Sports Talent Assessment Platform is ready! 🎉
