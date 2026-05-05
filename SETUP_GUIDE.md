# Setup Guide - Feedback Application

## Quick Start Guide

Follow these steps to run the Full Stack Feedback Application on your local machine.

---

## Prerequisites Check

Before starting, ensure you have:

1. **Node.js** (v14 or higher)
   ```bash
   node --version
   ```

2. **npm** (comes with Node.js)
   ```bash
   npm --version
   ```

3. **MongoDB** (Option A: Local OR Option B: MongoDB Atlas)

---

## Option A: Using Local MongoDB

### Step 1: Install MongoDB Locally

**Windows:**
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Install and follow the wizard
3. MongoDB will start automatically as a service

**Mac (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

### Step 2: Verify MongoDB is Running

```bash
mongosh
# or
mongo
```

If connected successfully, you'll see the MongoDB shell prompt.

---

## Option B: Using MongoDB Atlas (Cloud)

### Step 1: Create Free Account

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (M0 Free tier)
4. Wait 3-5 minutes for cluster creation

### Step 2: Get Connection String

1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. It looks like: `mongodb+srv://username:password@cluster.mongodb.net/`

### Step 3: Create Database User

1. Go to "Database Access"
2. Add new database user
3. Set username and password (remember these!)
4. Give "Read and write to any database" permission

### Step 4: Whitelist IP

1. Go to "Network Access"
2. Click "Add IP Address"
3. Choose "Allow access from anywhere" (0.0.0.0/0) for testing

---

## Backend Setup

### Step 1: Navigate to Server Directory

```bash
cd server
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- express
- mongoose
- cors
- dotenv
- body-parser
- nodemon (dev dependency)

### Step 3: Configure Environment Variables

The `.env` file has already been created with default settings:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/feedback_app
```

**If using MongoDB Atlas**, update the `MONGODB_URI`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/feedback_app?retryWrites=true&w=majority
```

Replace:
- `YOUR_USERNAME` - your database username
- `YOUR_PASSWORD` - your database password

### Step 4: Start Backend Server

```bash
npm run dev
```

You should see:
```
Server is running on http://localhost:5000
MongoDB connected successfully
```

✅ Backend is now running!

---

## Frontend Setup

### Step 1: Open New Terminal

Keep the backend terminal running and open a NEW terminal window.

### Step 2: Navigate to Client Directory

```bash
cd client
```

### Step 3: Install Dependencies

```bash
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- axios
- vite
- @vitejs/plugin-react

### Step 4: Start Frontend Application

```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

✅ Frontend is now running!

---

## Testing the Application

### Step 1: Open Browser

Navigate to: `http://localhost:5173`

### Step 2: Submit Feedback

1. You'll see the "Submit Feedback" form
2. Fill in:
   - Name: Your Name
   - Email: your.email@example.com
   - Message: This is a test feedback
3. Click "Submit Feedback"
4. You should see: "Feedback sent successfully"
5. Form will clear automatically

### Step 3: View All Feedbacks

1. Click "View All Feedbacks" in the navigation bar
2. You'll see a table with all submitted feedbacks
3. The table shows: #, Name, Email, Message, Date

### Step 4: Submit More Feedbacks

1. Go back to "Submit Feedback"
2. Add a few more test feedbacks
3. View them in "View All Feedbacks"

---

## Common Issues & Solutions

### Issue 1: MongoDB Connection Error

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
- Check if MongoDB is running: `mongosh` (should connect)
- For Windows: Check Services (Win+R → services.msc) and ensure MongoDB is started
- For Mac/Linux: `brew services list` or `sudo systemctl status mongodb`

### Issue 2: Backend Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
- Kill the process using port 5000
- Windows: `netstat -ano | findstr :5000` then `taskkill /PID <PID> /F`
- Mac/Linux: `lsof -ti:5000 | xargs kill -9`
- Or change PORT in `.env` to 5001, 5002, etc.

### Issue 3: Frontend Can't Connect to Backend

**Error:** Network errors in browser console

**Solution:**
- Ensure backend is running on port 5000
- Check backend terminal for any errors
- Verify `.env` file exists and has correct MONGODB_URI

### Issue 4: CORS Error

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
- Ensure `cors` is installed in backend: `npm install cors`
- Check `server.js` has: `app.use(cors())`
- Restart backend server

### Issue 5: "No Feedback" Message

**Solution:**
- This is normal if no feedbacks have been submitted yet
- Submit a feedback from the form page
- Click "Refresh" button on the View Feedbacks page

---

## Verifying Everything Works

### Backend Health Check

Open browser and go to: `http://localhost:5000`

You should see:
```json
{
  "message": "Welcome to the Feedback Application API",
  "status": "Server is running",
  "endpoints": {
    "api": "/api",
    "users": "/api/users",
    "feedback": {
      "post": "/api/feedback",
      "get": "/api/feedback"
    }
  }
}
```

### API Test

**Test POST endpoint:**
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","message":"Test message"}'
```

**Test GET endpoint:**
```bash
curl http://localhost:5000/api/feedback
```

---

## Development Workflow

### Running Both Servers

You need TWO terminal windows:

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### Stopping the Servers

Press `Ctrl + C` in each terminal to stop the servers.

### Making Changes

- **Frontend changes:** Vite hot-reloads automatically
- **Backend changes:** Nodemon restarts server automatically

---

## Production Deployment Notes

When deploying to production:

1. **Backend:**
   - Use `npm start` instead of `npm run dev`
   - Set proper environment variables
   - Use MongoDB Atlas (not local MongoDB)
   - Enable proper security (helmet, rate limiting)

2. **Frontend:**
   - Build: `npm run build`
   - Deploy the `dist` folder
   - Update API URL to production backend URL

---

## Need Help?

- Check MongoDB connection: Is MongoDB running?
- Check console logs: Look for errors in terminal
- Check browser console: Open DevTools (F12) → Console tab
- Check Network tab: See if API calls are being made

---

## Summary

✅ Backend runs on: `http://localhost:5000`  
✅ Frontend runs on: `http://localhost:5173`  
✅ MongoDB runs on: `mongodb://localhost:27017` (local) or Atlas (cloud)  

**You're all set! 🎉**

