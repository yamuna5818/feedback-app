# Full Stack Feedback Application

A modern, full-stack web application built with React, Node.js, Express, and MongoDB that allows users to submit feedback and view all submitted feedbacks in a beautiful, responsive interface.

![Project Banner](./screenshots/banner.png)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Prerequisites](#prerequisites)
- [MongoDB Setup](#mongodb-setup)
- [Installation & Running](#installation--running)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Project Demo](#project-demo)

---

## ✨ Features

- **Submit Feedback**: Users can submit feedback with their name, email, and message
- **View All Feedbacks**: Display all submitted feedbacks in a responsive table format
- **Real-time Validation**: Client-side and server-side form validation
- **Success Notifications**: Clear feedback messages for user actions
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Modern UI**: Beautiful gradient design with smooth animations
- **Auto-clear Forms**: Forms automatically clear after successful submission
- **Empty State Handling**: Friendly "No feedback" message when the list is empty
- **Error Handling**: Comprehensive error handling throughout the application
- **RESTful API**: Clean API architecture following REST principles

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - JavaScript library for building user interfaces
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API requests
- **Vite** - Next-generation frontend build tool
- **CSS3** - Modern styling with gradients and animations

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

---

## 📁 Folder Structure

```
PRT_EXAM/
│
├── client/                          # Frontend Application
│   ├── src/
│   │   ├── components/              # React Components
│   │   │   ├── FeedbackForm.jsx    # Feedback submission form
│   │   │   ├── FeedbackForm.css    # Form styling
│   │   │   ├── ViewFeedbacks.jsx   # Display all feedbacks
│   │   │   └── ViewFeedbacks.css   # Table styling
│   │   ├── App.jsx                  # Main app with routing
│   │   ├── App.css                  # Global app styles
│   │   ├── main.jsx                 # React entry point
│   │   └── index.css                # Base CSS reset
│   ├── index.html                   # HTML template
│   ├── package.json                 # Frontend dependencies
│   └── vite.config.js               # Vite configuration
│
├── server/                          # Backend Application
│   ├── models/
│   │   └── Feedback.js              # Mongoose feedback schema
│   ├── routes/
│   │   ├── api.js                   # Health check routes
│   │   └── feedbackRoutes.js        # Feedback API endpoints
│   ├── server.js                    # Express server setup
│   ├── package.json                 # Backend dependencies
│   └── .env                         # Environment variables
│
├── screenshots/                     # Project screenshots
├── README.md                        # Project documentation
└── Documentation files              # Additional guides
```

---

## ✅ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** (Local installation) OR **MongoDB Atlas** account (Cloud)
- **Git** (optional, for cloning)

### Check Your Installation

```bash
node --version    # Should show v14.0.0 or higher
npm --version     # Should show 6.0.0 or higher
```

---

## 🗄️ MongoDB Setup

You can use MongoDB in two ways: **locally** or with **MongoDB Atlas** (cloud).

### Option 1: MongoDB Atlas (Recommended - Cloud Database)

MongoDB Atlas is a free cloud database service. Perfect for development and testing.

#### Step 1: Create Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free" and create an account
3. Verify your email address

#### Step 2: Create a Cluster
1. After logging in, click "Build a Cluster"
2. Choose the **FREE tier** (M0 Sandbox)
3. Select a cloud provider (AWS, Google Cloud, or Azure)
4. Choose a region closest to you
5. Click "Create Cluster" (takes 3-5 minutes)

#### Step 3: Create Database User
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Set a username (e.g., `admin`) and strong password
5. Set user privileges to "Read and write to any database"
6. Click "Add User"

#### Step 4: Whitelist IP Address
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
   - This adds `0.0.0.0/0` to the whitelist
4. Click "Confirm"

#### Step 5: Get Connection String
1. Go back to "Database" (Clusters)
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like):
   ```
   mongodb+srv://username:<password>@cluster.mongodb.net/
   ```
5. Replace `<password>` with your actual database user password
6. Add database name at the end: `feedback_app`

**Final connection string example:**
```
mongodb+srv://admin:mypassword123@cluster0.abc123.mongodb.net/feedback_app?retryWrites=true&w=majority
```

### Option 2: Local MongoDB Installation

#### Windows:
1. Download MongoDB Community Server from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. Run the installer (.msi file)
3. Choose "Complete" installation
4. Install MongoDB as a Service (check the box)
5. MongoDB Compass will be installed automatically

#### macOS (using Homebrew):
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu/Debian):
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

#### Verify Installation:
```bash
mongosh
# or
mongo
```

If connected successfully, you'll see the MongoDB shell prompt.

**Local connection string:**
```
mongodb://localhost:27017/feedback_app
```

---

## 🚀 Installation & Running

### Step 1: Clone or Download the Project

```bash
# If using Git
git clone <repository-url>
cd PRT_EXAM

# Or download and extract the ZIP file
```

### Step 2: Backend Setup

#### 2.1 Navigate to Server Directory
```bash
cd server
```

#### 2.2 Install Dependencies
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

#### 2.3 Configure Environment Variables

The `.env` file should already exist in the `server` directory. If not, create it:

```bash
# Create .env file
touch .env    # macOS/Linux
# OR
type nul > .env    # Windows
```

Edit `.env` file:

**For MongoDB Atlas:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/feedback_app?retryWrites=true&w=majority
```

**For Local MongoDB:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/feedback_app
```

Replace `username` and `password` with your actual MongoDB Atlas credentials.

#### 2.4 Start Backend Server
```bash
npm run dev
```

You should see:
```
Server is running on http://localhost:5000
MongoDB connected successfully
```

✅ **Backend is now running!**

### Step 3: Frontend Setup

**Open a NEW terminal window** (keep the backend running)

#### 3.1 Navigate to Client Directory
```bash
cd client
```

#### 3.2 Install Dependencies
```bash
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- axios
- vite

#### 3.3 Start Frontend Application
```bash
npm run dev
```

You should see:
```
VITE v5.x.x ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

✅ **Frontend is now running!**

### Step 4: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

---

## 🎯 API Endpoints

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Server Health Check
```http
GET /
```
**Response:**
```json
{
  "message": "Welcome to the Feedback Application API",
  "status": "Server is running",
  "endpoints": {
    "healthCheck": "/api",
    "feedback": {
      "getAll": "GET /api/feedback",
      "create": "POST /api/feedback",
      "getById": "GET /api/feedback/:id"
    }
  }
}
```

#### 2. Get All Feedbacks
```http
GET /api/feedback
```
**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "message": "Great application!",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

#### 3. Create New Feedback
```http
POST /api/feedback
Content-Type: application/json
```
**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "message": "Excellent user interface!"
}
```
**Response (201 Created):**
```json
{
  "success": true,
  "message": "Feedback sent successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "message": "Excellent user interface!",
    "createdAt": "2024-01-15T10:35:00.000Z"
  }
}
```

#### 4. Get Single Feedback by ID
```http
GET /api/feedback/:id
```
**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Great application!",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Error Responses

**400 Bad Request** - Validation Error
```json
{
  "success": false,
  "error": "All fields are required (name, email, message)"
}
```

**404 Not Found**
```json
{
  "success": false,
  "error": "Feedback not found"
}
```

**500 Internal Server Error**
```json
{
  "success": false,
  "error": "Failed to submit feedback. Please try again."
}
```

---

## 📸 Screenshots

### 1. Home Page - Submit Feedback Form

![Feedback Form](./screenshots/feedback-form.png)

**Features shown:**
- Clean, modern form design
- Input fields for Name, Email, and Message
- Submit button
- Gradient background

### 2. Success Message

![Success Message](./screenshots/success-message.png)

**Features shown:**
- "Feedback sent successfully" notification
- Green success alert
- Form automatically cleared

### 3. View All Feedbacks - Populated Table

![Feedbacks Table](./screenshots/feedbacks-table.png)

**Features shown:**
- Responsive table layout
- Columns: #, Name, Email, Message, Date
- Feedback count display
- Refresh button
- Multiple feedback entries

### 4. Empty State

![Empty State](./screenshots/empty-state.png)

**Features shown:**
- "No Feedback" message
- Friendly empty state design
- Icon illustration

### 5. Responsive Mobile View

![Mobile View](./screenshots/mobile-view.png)

**Features shown:**
- Mobile-optimized layout
- Touch-friendly buttons
- Scrollable table on small screens

### 6. Navigation

![Navigation Bar](./screenshots/navigation.png)

**Features shown:**
- "Submit Feedback" and "View All Feedbacks" links
- Active link highlighting
- Responsive navigation

---

## 🎬 Project Demo

### How to Use the Application

#### Submitting Feedback:

1. **Navigate to Home Page**
   - Open http://localhost:5173 in your browser
   - You'll see the "Submit Feedback" form

2. **Fill in the Form**
   - **Name**: Enter your full name (e.g., "John Doe")
   - **Email**: Enter your email address (e.g., "john@example.com")
   - **Message**: Enter your feedback message

3. **Submit**
   - Click the "Submit Feedback" button
   - You'll see a green success message: "Feedback sent successfully"
   - The form will automatically clear

#### Viewing All Feedbacks:

1. **Navigate to View Page**
   - Click "View All Feedbacks" in the navigation bar

2. **Browse Feedbacks**
   - See all submitted feedbacks in a table
   - Each entry shows: Serial #, Name, Email, Message, and Date
   - The total count is displayed at the top

3. **Refresh Data**
   - Click the "Refresh" button to reload the latest feedbacks

---

## 🧪 Testing the Application

### Manual Testing

#### Test 1: Submit Valid Feedback
```
Name: Test User
Email: test@example.com
Message: This is a test feedback

Expected: Success message appears, form clears
```

#### Test 2: Submit with Invalid Email
```
Name: Test User
Email: invalid-email
Message: Test message

Expected: Error message "Please enter a valid email address"
```

#### Test 3: Submit with Empty Fields
```
Name: (empty)
Email: (empty)
Message: (empty)

Expected: Error message "All fields are required"
```

#### Test 4: View Empty Feedback List
```
Action: Navigate to "View All Feedbacks" before submitting any

Expected: "No Feedback" message with icon
```

#### Test 5: View Populated List
```
Action: Submit 2-3 feedbacks, then view all

Expected: Table with all feedbacks, sorted by newest first
```

### API Testing with cURL

#### Test POST Endpoint:
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "name": "API Test User",
    "email": "api@test.com",
    "message": "Testing via cURL"
  }'
```

#### Test GET Endpoint:
```bash
curl http://localhost:5000/api/feedback
```

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### Issue 1: "MongoDB connection error"
**Solution:**
- Check if MongoDB is running (for local installation)
- Verify connection string in `.env` file
- For Atlas: Check if IP is whitelisted and credentials are correct

#### Issue 2: "Port 5000 already in use"
**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

#### Issue 3: "Cannot connect to backend"
**Solution:**
- Ensure backend server is running on port 5000
- Check browser console for errors
- Verify CORS is enabled in `server.js`

#### Issue 4: Frontend won't start
**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port number | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/feedback_app |

---

## 🚀 Deployment

### Backend Deployment (Heroku/Render)

1. Add start script to `package.json`:
```json
"scripts": {
  "start": "node server.js"
}
```

2. Set environment variables on your hosting platform
3. Deploy using Git or platform CLI

### Frontend Deployment (Vercel/Netlify)

1. Build the production version:
```bash
npm run build
```

2. Deploy the `dist` folder
3. Update API URL in frontend code to production backend URL

---

## 📄 License

This project is open source and available for educational purposes.

---

## 👨‍💻 Author

Created as a Full Stack Development Project

---

## 🙏 Acknowledgments

- React team for the amazing library
- MongoDB team for the database
- Express.js for the web framework
- Vite for the blazing-fast build tool

---

## 📞 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Ensure MongoDB is running
4. Check that both servers are running without errors
5. Review the documentation files included in the project

---

**⭐ If you found this project helpful, please give it a star!**

---

## Quick Reference

### Start Both Servers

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

**Access:** http://localhost:5173

---

**Happy Coding! 🚀**
