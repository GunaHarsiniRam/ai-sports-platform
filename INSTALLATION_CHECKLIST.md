# Installation Verification Checklist

## ✅ Pre-Installation Checks

### 1. Node.js Installation
```bash
node --version
# Expected: v16.0.0 or higher
```

### 2. Python Installation
```bash
python --version
# Expected: Python 3.8.0 or higher
```

### 3. MongoDB Installation
```bash
mongod --version
# Expected: db version v4.0.0 or higher
```

### 4. npm Installation
```bash
npm --version
# Expected: 8.0.0 or higher
```

### 5. pip Installation
```bash
pip --version
# Expected: pip 20.0.0 or higher
```

---

## 📦 Dependency Installation

### Backend Dependencies
```bash
cd backend
npm install

# Verify installation
npm list express mongoose dotenv bcryptjs jsonwebtoken multer cors
```

### Frontend Dependencies
```bash
cd frontend
npm install

# Verify installation
npm list react react-dom react-router-dom axios
```

### Python Dependencies
```bash
cd backend/ai-module
pip install -r requirements.txt

# Verify installation
pip list | findstr "opencv mediapipe numpy"
```

---

## 🔧 Configuration Checks

### Backend .env File
Location: `backend/.env`

Required variables:
- ✓ PORT=5000
- ✓ MONGODB_URI=mongodb://localhost:27017/sports-platform
- ✓ JWT_SECRET=(any secret key)
- ✓ PYTHON_PATH=python
- ✓ NODE_ENV=development

### Frontend .env File
Location: `frontend/.env`

Required variables:
- ✓ REACT_APP_API_URL=http://localhost:5000/api

---

## 🗂️ Directory Structure Verification

### Backend Structure
```
backend/
├── ✓ controllers/ (5 files)
├── ✓ routes/ (5 files)
├── ✓ models/ (3 files)
├── ✓ middleware/ (2 files)
├── ✓ ai-module/ (5 files)
├── ✓ uploads/ (empty directory)
├── ✓ server.js
├── ✓ seedAdmin.js
├── ✓ package.json
└── ✓ .env
```

### Frontend Structure
```
frontend/
├── ✓ public/index.html
├── ✓ src/
│   ├── ✓ pages/ (6 files)
│   ├── ✓ components/ (3 files)
│   ├── ✓ services/ (1 file)
│   ├── ✓ utils/ (1 file)
│   ├── ✓ App.js
│   ├── ✓ index.js
│   └── ✓ index.css
├── ✓ package.json
└── ✓ .env
```

---

## 🚀 Service Startup Verification

### 1. Start MongoDB
```bash
mongod
# Expected: [initandlisten] waiting for connections on port 27017
```

### 2. Start Backend
```bash
cd backend
npm start
# Expected: 
# ✅ MongoDB Connected
# 🚀 Server running on port 5000
```

### 3. Test Backend Health
Open browser: http://localhost:5000/api/health
```json
Expected: {"status":"OK","message":"Server is running"}
```

### 4. Seed Test Data
Open browser: http://localhost:5000/api/tests/seed
```json
Expected: {"message":"Tests seeded successfully","tests":[...]}
```

### 5. Seed Admin User
```bash
cd backend
node seedAdmin.js
# Expected:
# Connected to MongoDB
# ✅ Admin user created successfully
# Email: admin@sai.gov.in
# Password: admin123
```

### 6. Start Frontend
```bash
cd frontend
npm start
# Expected: 
# Compiled successfully!
# webpack compiled with 0 warnings
# Browser opens at http://localhost:3000
```

---

## 🧪 Functionality Testing

### Test 1: Home Page
- ✓ Navigate to http://localhost:3000
- ✓ See "AI-Powered Sports Talent Assessment" title
- ✓ See "Get Started" and "Login" buttons
- ✓ See 4 feature cards
- ✓ See 10 fitness tests listed

### Test 2: Registration
- ✓ Click "Get Started" or "Register"
- ✓ Fill registration form
- ✓ Submit successfully
- ✓ Redirect to login page

### Test 3: Login
- ✓ Enter email and password
- ✓ Click "Login"
- ✓ Redirect to dashboard
- ✓ See navbar with user name

### Test 4: Dashboard
- ✓ See statistics cards
- ✓ See 10 test cards
- ✓ Each card has "Start Test" button
- ✓ See "Recent Results" section

### Test 5: Video Upload
- ✓ Click "Start Test" on any test
- ✓ See test instructions
- ✓ See file upload area
- ✓ Select video file
- ✓ Click "Upload & Analyze"
- ✓ See success message

### Test 6: Admin Login
- ✓ Logout from athlete account
- ✓ Login with admin@sai.gov.in / admin123
- ✓ See "Admin" link in navbar
- ✓ Click "Admin" to access dashboard

### Test 7: Admin Dashboard
- ✓ See statistics cards
- ✓ See 3 tabs: Overview, Athletes, Results
- ✓ Click "Athletes" tab - see registered athletes
- ✓ Click "Results" tab - see test submissions
- ✓ Change result status using dropdown

---

## 🤖 AI Module Testing

### Test Python Scripts Directly

#### Test 1: Sit-up Counter
```bash
cd backend/ai-module
python situp_counter.py path/to/video.mp4
# Expected: JSON output with score and metrics
```

#### Test 2: Jump Detector
```bash
python jump_detector.py path/to/video.mp4
# Expected: JSON output with jump height
```

#### Test 3: Run Tracker
```bash
python run_tracker.py path/to/video.mp4
# Expected: JSON output with time metrics
```

---

## 🔍 Common Issues & Solutions

### Issue 1: MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB with `mongod` command

### Issue 2: Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Kill process on port 5000 or change PORT in .env

### Issue 3: Python Module Not Found
```
ModuleNotFoundError: No module named 'cv2'
```
**Solution**: 
```bash
cd backend/ai-module
pip install -r requirements.txt
```

### Issue 4: CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution**: Ensure backend is running and CORS is enabled

### Issue 5: Video Upload Fails
**Solution**: 
- Check file size (max 100MB)
- Check file format (MP4, AVI, MOV, MKV, WebM)
- Ensure uploads/ directory exists

---

## ✅ Final Verification Checklist

- [ ] Node.js installed and verified
- [ ] Python installed and verified
- [ ] MongoDB installed and running
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Python dependencies installed
- [ ] Backend .env configured
- [ ] Frontend .env configured
- [ ] MongoDB connected successfully
- [ ] Backend server running on port 5000
- [ ] Frontend running on port 3000
- [ ] Test data seeded
- [ ] Admin user created
- [ ] Home page loads correctly
- [ ] Registration works
- [ ] Login works
- [ ] Dashboard displays tests
- [ ] Video upload works
- [ ] Admin dashboard accessible
- [ ] AI scripts execute successfully

---

## 🎉 Success!

If all checks pass, your AI-Powered Sports Talent Assessment Platform is fully installed and operational!

**Next Steps:**
1. Register as an athlete
2. Upload a test video
3. View AI analysis results
4. Explore admin dashboard
5. Check leaderboards

**For detailed usage instructions, see:**
- README.md
- QUICKSTART.md
- docs/SETUP.md

---

**Happy Testing! 🏆**
