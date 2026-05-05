# Quick Start - 5 Minutes Setup

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies (2 minutes)

Open two terminals:

**Terminal 1 (Backend):**
```bash
cd server
npm install
```

**Terminal 2 (Frontend):**
```bash
cd client
npm install
```

### Step 2: Setup MongoDB (1 minute)

**Option A - Local MongoDB:**
- Make sure MongoDB is installed and running
- Default connection: `mongodb://localhost:27017/feedback_app`

**Option B - MongoDB Atlas (Cloud - Recommended for testing):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up free
3. Create cluster
4. Get connection string
5. Update `server/.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/feedback_app
```

### Step 3: Run the Application (1 minute)

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```
Wait for: `MongoDB connected successfully`

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

### Step 4: Open in Browser (30 seconds)

Navigate to: **http://localhost:5173**

### Step 5: Test It! (30 seconds)

1. Fill the form and click "Submit Feedback"
2. Click "View All Feedbacks" to see your submission

---

## ✅ You're Done!

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- MongoDB: Local or Atlas

---

## 🆘 Quick Troubleshooting

**MongoDB not connected?**
- Check if MongoDB is running: `mongosh`
- Or use MongoDB Atlas (cloud)

**Port already in use?**
- Change PORT in `server/.env`

**Can't reach backend?**
- Ensure backend is running on port 5000
- Check terminal for errors

---

For detailed setup instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)

