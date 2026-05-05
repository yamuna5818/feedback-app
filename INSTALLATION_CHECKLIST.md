# Installation Checklist

## ✅ Step-by-Step Installation Guide

Follow this checklist to ensure everything is set up correctly.

---

## Prerequisites Check

### 1. Node.js Installed
```bash
node --version
```
Expected: v14.0.0 or higher

- [ ] Node.js is installed

### 2. npm Installed
```bash
npm --version
```
Expected: 6.0.0 or higher

- [ ] npm is installed

### 3. MongoDB Setup
Choose ONE option:

**Option A: Local MongoDB**
```bash
mongosh
```
Should connect successfully

- [ ] MongoDB is installed and running locally

**Option B: MongoDB Atlas (Recommended)**
- [ ] Created account at https://www.mongodb.com/cloud/atlas
- [ ] Created a free cluster
- [ ] Created database user
- [ ] Whitelisted IP (0.0.0.0/0 for testing)
- [ ] Copied connection string

---

## Backend Installation

### Step 1: Navigate to Server Directory
```bash
cd server
```
- [ ] Changed to server directory

### Step 2: Install Dependencies
```bash
npm install
```
Wait for installation to complete...

- [ ] All packages installed successfully
- [ ] No error messages

### Step 3: Create .env File
Create a file named `.env` in the `server` directory with:

**For Local MongoDB:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/feedback_app
```

**For MongoDB Atlas:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/feedback_app?retryWrites=true&w=majority
```

Replace USERNAME and PASSWORD with your actual credentials.

- [ ] .env file created
- [ ] PORT is set to 5000
- [ ] MONGODB_URI is configured correctly

### Step 4: Test Backend
```bash
npm run dev
```

Expected output:
```
Server is running on http://localhost:5000
MongoDB connected successfully
```

- [ ] Server starts without errors
- [ ] "MongoDB connected successfully" appears
- [ ] No error messages

### Step 5: Test API
Open browser: http://localhost:5000

Should see JSON response with "Welcome to the Feedback Application API"

- [ ] API responds correctly
- [ ] JSON data is visible

**Keep this terminal open!**

---

## Frontend Installation

### Step 1: Open New Terminal
Open a NEW terminal window (keep backend running)

- [ ] New terminal opened

### Step 2: Navigate to Client Directory
```bash
cd client
```
- [ ] Changed to client directory

### Step 3: Install Dependencies
```bash
npm install
```
Wait for installation to complete...

- [ ] All packages installed successfully
- [ ] No error messages

### Step 4: Start Frontend
```bash
npm run dev
```

Expected output:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

- [ ] Vite server starts successfully
- [ ] Port 5173 is shown (or alternative)
- [ ] No error messages

### Step 5: Open in Browser
Navigate to: http://localhost:5173

- [ ] Browser opens successfully
- [ ] Application loads
- [ ] Navigation bar is visible
- [ ] No console errors (F12 to check)

---

## Functionality Testing

### Test 1: Submit Feedback
1. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Message: This is a test feedback

2. Click "Submit Feedback"

Expected:
- [ ] "Feedback sent successfully" message appears
- [ ] Form fields clear automatically
- [ ] No errors in console

### Test 2: View Feedbacks
1. Click "View All Feedbacks" in navigation

Expected:
- [ ] Page loads successfully
- [ ] Table displays with your feedback
- [ ] Shows: #, Name, Email, Message, Date
- [ ] Data is formatted correctly

### Test 3: Empty State
1. If no feedbacks exist:

Expected:
- [ ] "No Feedback" message appears
- [ ] Icon is displayed
- [ ] No errors

### Test 4: Multiple Feedbacks
1. Submit 2-3 more feedbacks
2. View all feedbacks page

Expected:
- [ ] All feedbacks are visible
- [ ] Count is correct
- [ ] Sorted by newest first
- [ ] Table is scrollable (if needed)

### Test 5: Refresh
1. Click "Refresh" button on View Feedbacks page

Expected:
- [ ] Data reloads
- [ ] All feedbacks still visible
- [ ] No errors

---

## Responsive Design Testing

### Mobile View
1. Press F12 to open DevTools
2. Click device toggle (mobile icon)
3. Select iPhone or Android device

Expected:
- [ ] Layout adapts to mobile screen
- [ ] Form is usable
- [ ] Table is scrollable
- [ ] Navigation is responsive
- [ ] No horizontal scroll

### Tablet View
1. Select iPad or tablet device

Expected:
- [ ] Layout looks good
- [ ] All features work
- [ ] Proper spacing

---

## API Testing

### Test GET Endpoint
```bash
curl http://localhost:5000/api/feedback
```

Expected:
- [ ] Returns JSON response
- [ ] Includes "success": true
- [ ] Includes "count" field
- [ ] Includes "data" array

### Test POST Endpoint
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{"name":"API Test","email":"api@test.com","message":"Testing API"}'
```

Expected:
- [ ] Returns success response
- [ ] Status 201
- [ ] Returns created feedback object

---

## Troubleshooting Checklist

### If Backend Won't Start:

- [ ] MongoDB is running (check with `mongosh`)
- [ ] .env file exists in server directory
- [ ] .env has correct MONGODB_URI
- [ ] Port 5000 is not in use
- [ ] All dependencies installed (`npm install`)

### If Frontend Won't Start:

- [ ] Port 5173 is not in use
- [ ] All dependencies installed (`npm install`)
- [ ] No syntax errors in code
- [ ] Node modules folder exists

### If "Cannot Connect to Backend":

- [ ] Backend server is running
- [ ] Backend is on port 5000
- [ ] Check browser console for errors
- [ ] Check Network tab in DevTools
- [ ] CORS is enabled in server.js

### If "MongoDB Connection Error":

- [ ] MongoDB is running (local)
- [ ] Connection string is correct
- [ ] Username/password are correct (Atlas)
- [ ] IP is whitelisted (Atlas)
- [ ] Cluster is running (Atlas)

---

## Database Verification

### Check Data in MongoDB

```bash
# Connect to MongoDB
mongosh

# Switch to database
use feedback_app

# View all feedbacks
db.feedbacks.find().pretty()

# Count feedbacks
db.feedbacks.countDocuments()
```

Expected:
- [ ] Can connect to MongoDB
- [ ] Database "feedback_app" exists
- [ ] Collection "feedbacks" exists
- [ ] Data matches what you submitted

---

## Final Verification

### Backend Checklist
- [ ] Server running on port 5000
- [ ] MongoDB connected
- [ ] GET /api/feedback works
- [ ] POST /api/feedback works
- [ ] No console errors

### Frontend Checklist
- [ ] App running on port 5173
- [ ] Navigation works
- [ ] Can submit feedback
- [ ] Can view all feedbacks
- [ ] Responsive design works
- [ ] No console errors

### Integration Checklist
- [ ] Frontend can reach backend
- [ ] Data saves to MongoDB
- [ ] Data retrieves from MongoDB
- [ ] Success messages appear
- [ ] Error handling works

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port already in use | Change PORT in .env or kill process |
| MongoDB connection failed | Check MongoDB is running |
| Cannot reach backend | Ensure backend is on port 5000 |
| CORS error | Check cors() is in server.js |
| Form doesn't submit | Check backend is running |
| No feedbacks showing | Submit a feedback first |

---

## Success Criteria

Your installation is successful if:

✅ Backend server runs without errors  
✅ Frontend app loads in browser  
✅ MongoDB connection is established  
✅ Can submit feedback  
✅ Can view all feedbacks  
✅ No errors in browser console  
✅ No errors in terminal  

---

## 🎉 Installation Complete!

If all checkboxes are checked, you're ready to:
- ✅ Use the application
- ✅ Demo the features
- ✅ Submit the project
- ✅ Deploy to production

---

## Next Steps

- Read **FEATURES.md** for complete feature list
- Read **API_TESTING.md** for testing guide
- Read **README.md** for full documentation

---

**Congratulations! Your Full Stack Feedback Application is ready!** 🚀

