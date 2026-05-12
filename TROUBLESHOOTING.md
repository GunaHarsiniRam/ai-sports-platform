# Troubleshooting Guide

## 🔧 Common Issues and Solutions

---

## Backend Issues

### 1. MongoDB Connection Failed

**Error:**
```
❌ MongoDB Connection Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**
- Ensure MongoDB is running: `mongod`
- Check if MongoDB service is installed
- Verify MONGODB_URI in backend/.env
- Try connecting to MongoDB Compass to verify connection

**Windows:**
```bash
# Start MongoDB as service
net start MongoDB

# Or run manually
mongod
```

---

### 2. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**

**Option 1: Kill the process**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Alternative
npx kill-port 5000
```

**Option 2: Change port**
Edit `backend/.env`:
```
PORT=5001
```

---

### 3. JWT Secret Not Defined

**Error:**
```
Error: JWT_SECRET is not defined
```

**Solution:**
Create or update `backend/.env`:
```
JWT_SECRET=your_super_secret_key_here_change_in_production
```

---

### 4. Module Not Found

**Error:**
```
Error: Cannot find module 'express'
```

**Solution:**
```bash
cd backend
npm install
```

---

### 5. Multer Upload Error

**Error:**
```
Error: ENOENT: no such file or directory, open 'uploads/...'
```

**Solution:**
```bash
cd backend
mkdir uploads
```

---

## Frontend Issues

### 1. React Scripts Not Found

**Error:**
```
'react-scripts' is not recognized as an internal or external command
```

**Solution:**
```bash
cd frontend
npm install
```

---

### 2. API Connection Failed

**Error:**
```
Network Error / ERR_CONNECTION_REFUSED
```

**Solutions:**
- Ensure backend is running on port 5000
- Check REACT_APP_API_URL in frontend/.env
- Verify backend health: http://localhost:5000/api/health
- Check CORS configuration in backend/server.js

---

### 3. Blank Page After Build

**Error:**
White screen or blank page

**Solutions:**
- Check browser console for errors
- Clear browser cache
- Verify all imports in components
- Check React version compatibility

---

### 4. Routing Not Working

**Error:**
```
Cannot GET /dashboard
```

**Solution:**
This is normal for React Router. Always access via http://localhost:3000 (not direct URLs)

---

## Python/AI Module Issues

### 1. Python Not Found

**Error:**
```
'python' is not recognized as an internal or external command
```

**Solutions:**

**Option 1: Add Python to PATH**
- Reinstall Python with "Add to PATH" checked

**Option 2: Use full path**
Edit `backend/.env`:
```
PYTHON_PATH=C:\Python39\python.exe
```

**Option 3: Use python3**
```
PYTHON_PATH=python3
```

---

### 2. OpenCV Import Error

**Error:**
```
ModuleNotFoundError: No module named 'cv2'
```

**Solution:**
```bash
pip install opencv-python
# or
pip install opencv-python==4.8.1.78
```

---

### 3. MediaPipe Import Error

**Error:**
```
ModuleNotFoundError: No module named 'mediapipe'
```

**Solution:**
```bash
pip install mediapipe
# or
pip install mediapipe==0.10.7
```

---

### 4. NumPy Version Conflict

**Error:**
```
ImportError: numpy.core.multiarray failed to import
```

**Solution:**
```bash
pip uninstall numpy
pip install numpy==1.24.3
```

---

### 5. Video Processing Fails

**Error:**
AI analysis returns no results or errors

**Solutions:**
- Verify video file is not corrupted
- Check video format (MP4, AVI, MOV, MKV, WebM)
- Ensure video has clear view of person
- Check Python script output manually:
```bash
cd backend/ai-module
python situp_counter.py path/to/video.mp4
```

---

## Database Issues

### 1. Duplicate Key Error

**Error:**
```
E11000 duplicate key error collection
```

**Solution:**
User with that email already exists. Use different email or delete existing user.

```javascript
// In MongoDB shell
db.users.deleteOne({ email: "duplicate@email.com" })
```

---

### 2. Validation Error

**Error:**
```
ValidationError: User validation failed
```

**Solution:**
Check required fields in registration form:
- name (required)
- email (required, valid format)
- password (required)
- age (required, number)
- gender (required)

---

### 3. Cannot Read Property of Undefined

**Error:**
```
TypeError: Cannot read property '_id' of undefined
```

**Solution:**
- Ensure test data is seeded: http://localhost:5000/api/tests/seed
- Check database connection
- Verify populate() calls in queries

---

## Authentication Issues

### 1. Token Expired

**Error:**
```
Error: jwt expired
```

**Solution:**
- Logout and login again
- Token expires after 30 days
- Clear localStorage:
```javascript
localStorage.clear()
```

---

### 2. Invalid Token

**Error:**
```
Error: invalid token
```

**Solution:**
- Logout and login again
- Check JWT_SECRET matches in .env
- Clear browser localStorage

---

### 3. Unauthorized Access

**Error:**
```
Error: Not authorized, no token
```

**Solution:**
- Ensure you're logged in
- Check token is stored in localStorage
- Verify Authorization header in API calls

---

## File Upload Issues

### 1. File Too Large

**Error:**
```
Error: File too large
```

**Solution:**
- Maximum file size is 100MB
- Compress video before uploading
- Use lower resolution (720p is sufficient)

---

### 2. Invalid File Type

**Error:**
```
Error: Only video files are allowed
```

**Solution:**
Supported formats:
- MP4 (.mp4)
- AVI (.avi)
- MOV (.mov)
- MKV (.mkv)
- WebM (.webm)

---

### 3. Upload Stuck at Processing

**Issue:**
Video uploaded but status stays "processing"

**Solutions:**
- Check backend console for Python errors
- Verify Python dependencies installed
- Test AI script manually
- Check video file is not corrupted
- Restart backend server

---

## Performance Issues

### 1. Slow Video Processing

**Issue:**
AI analysis takes too long

**Solutions:**
- Use shorter videos (30-60 seconds recommended)
- Reduce video resolution
- Ensure sufficient system resources
- Close other applications
- Consider using GPU acceleration (advanced)

---

### 2. Frontend Slow to Load

**Issue:**
React app loads slowly

**Solutions:**
- Clear browser cache
- Check network tab for slow API calls
- Optimize images and assets
- Use production build: `npm run build`

---

### 3. Database Queries Slow

**Issue:**
API responses are slow

**Solutions:**
- Add indexes to MongoDB collections
- Limit query results with pagination
- Use select() to fetch only needed fields
- Consider caching with Redis (advanced)

---

## Development Issues

### 1. Hot Reload Not Working

**Issue:**
Changes not reflecting in browser

**Solutions:**
- Restart development server
- Clear browser cache (Ctrl+Shift+R)
- Check for syntax errors in console
- Verify file is saved

---

### 2. ESLint Errors

**Issue:**
Linting errors preventing compilation

**Solutions:**
- Fix the errors shown
- Temporarily disable: Add `// eslint-disable-next-line`
- Update .eslintrc configuration

---

### 3. CORS Errors in Development

**Issue:**
```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Solutions:**
- Ensure backend CORS is enabled (already configured)
- Check API URL in frontend/.env
- Verify backend is running
- Use proxy in package.json (alternative):
```json
"proxy": "http://localhost:5000"
```

---

## Testing Issues

### 1. Cannot Create Admin User

**Issue:**
Admin user creation fails

**Solutions:**
```bash
# Run seed script
cd backend
node seedAdmin.js

# Or manually in MongoDB
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)
```

---

### 2. Test Data Not Showing

**Issue:**
No tests appear on dashboard

**Solutions:**
- Seed test data: http://localhost:5000/api/tests/seed
- Check MongoDB connection
- Verify API call in browser Network tab
- Check backend console for errors

---

### 3. Leaderboard Empty

**Issue:**
No results in leaderboard

**Solutions:**
- Upload and complete at least one test
- Ensure test status is "completed"
- Check filter parameters
- Verify API endpoint returns data

---

## Windows-Specific Issues

### 1. Path Issues

**Error:**
```
Error: spawn python ENOENT
```

**Solution:**
Use full path in backend/.env:
```
PYTHON_PATH=C:\Users\YourName\AppData\Local\Programs\Python\Python39\python.exe
```

---

### 2. Permission Denied

**Error:**
```
Error: EACCES: permission denied
```

**Solutions:**
- Run terminal as Administrator
- Check folder permissions
- Disable antivirus temporarily
- Use different directory

---

### 3. Line Ending Issues

**Error:**
Git shows all files as modified

**Solution:**
```bash
git config core.autocrlf true
```

---

## Emergency Reset

### Complete Reset Procedure

If nothing works, try complete reset:

```bash
# 1. Stop all services (Ctrl+C in all terminals)

# 2. Delete node_modules
cd backend
rmdir /s /q node_modules
cd ../frontend
rmdir /s /q node_modules

# 3. Clear npm cache
npm cache clean --force

# 4. Reinstall dependencies
cd backend
npm install
cd ../frontend
npm install

# 5. Clear MongoDB database
mongo
use sports-platform
db.dropDatabase()
exit

# 6. Restart everything
mongod
cd backend && npm start
cd frontend && npm start

# 7. Reseed data
# Browser: http://localhost:5000/api/tests/seed
cd backend && node seedAdmin.js
```

---

## Getting Help

### Check Logs

**Backend logs:**
- Check terminal where backend is running
- Look for error stack traces

**Frontend logs:**
- Open browser DevTools (F12)
- Check Console tab
- Check Network tab for API errors

**MongoDB logs:**
- Check terminal where mongod is running

### Debug Mode

Enable detailed logging:

**Backend:**
Add to server.js:
```javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

**Frontend:**
Add console.logs in components:
```javascript
console.log('API Response:', response.data);
```

---

## Still Having Issues?

1. ✓ Check all prerequisites are installed
2. ✓ Verify .env files are configured
3. ✓ Ensure all services are running
4. ✓ Check error messages carefully
5. ✓ Review installation checklist
6. ✓ Try emergency reset procedure

---

**Most issues are resolved by:**
- Ensuring all services are running
- Verifying environment variables
- Reinstalling dependencies
- Checking error logs

**Good luck! 🚀**
