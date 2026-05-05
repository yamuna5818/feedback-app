# API Testing Guide

## Testing with cURL

### 1. Test Server is Running

```bash
curl http://localhost:5000
```

Expected Response:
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

---

## POST /api/feedback - Create Feedback

### Test 1: Valid Feedback Submission

```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Great application! Very user-friendly."
  }'
```

Expected Response (201 Created):
```json
{
  "success": true,
  "message": "Feedback sent successfully",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Great application! Very user-friendly.",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Test 2: Missing Required Field

```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com"
  }'
```

Expected Response (400 Bad Request):
```json
{
  "success": false,
  "error": "All fields are required (name, email, message)"
}
```

### Test 3: Invalid Email Format

```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "invalid-email",
    "message": "This should fail"
  }'
```

Expected Response (400 Bad Request):
```json
{
  "success": false,
  "error": "Invalid email format"
}
```

---

## GET /api/feedback - Retrieve All Feedbacks

### Test 4: Get All Feedbacks

```bash
curl http://localhost:5000/api/feedback
```

Expected Response (200 OK):
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "message": "Great application! Very user-friendly.",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### Test 5: Empty Feedback List

If no feedbacks exist:

```bash
curl http://localhost:5000/api/feedback
```

Expected Response (200 OK):
```json
{
  "success": true,
  "count": 0,
  "data": []
}
```

---

## Testing with Postman

### Setup
1. Download Postman from https://www.postman.com/downloads/
2. Create a new Collection: "Feedback API"

### POST Request Setup
- Method: POST
- URL: `http://localhost:5000/api/feedback`
- Headers:
  - Key: `Content-Type`
  - Value: `application/json`
- Body (raw JSON):
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "message": "Excellent feedback system!"
}
```

### GET Request Setup
- Method: GET
- URL: `http://localhost:5000/api/feedback`
- No headers or body needed

---

## Testing with Browser

### GET Request (View in Browser)
Simply open: `http://localhost:5000/api/feedback`

### POST Request (Use Browser Console)

Open browser console (F12) and run:

```javascript
fetch('http://localhost:5000/api/feedback', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Browser User',
    email: 'browser@example.com',
    message: 'Testing from browser console!'
  })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## Testing with Thunder Client (VS Code Extension)

1. Install Thunder Client extension in VS Code
2. Create New Request
3. Set method and URL
4. Add body for POST requests
5. Click Send

---

## Sample Test Data

```json
// Test 1: Positive feedback
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "message": "Love the clean UI and smooth user experience!"
}

// Test 2: Bug report
{
  "name": "Bob Smith",
  "email": "bob@test.com",
  "message": "Found a small bug in the date formatting."
}

// Test 3: Feature request
{
  "name": "Charlie Brown",
  "email": "charlie@email.com",
  "message": "Would be great to have a delete feature!"
}

// Test 4: General feedback
{
  "name": "Diana Prince",
  "email": "diana@company.com",
  "message": "Great work! The application is very intuitive."
}

// Test 5: Long message
{
  "name": "Eve Adams",
  "email": "eve@example.com",
  "message": "This is a much longer feedback message to test how the application handles longer text content. The feedback system should be able to handle messages of varying lengths without any issues. Great job on building this!"
}
```

---

## Expected Behavior Checklist

### POST /api/feedback
- [ ] Returns 201 status on success
- [ ] Returns 400 status on validation error
- [ ] Returns 500 status on server error
- [ ] Saves data to MongoDB
- [ ] Returns created document with _id
- [ ] Includes createdAt timestamp
- [ ] Email is stored in lowercase
- [ ] Trims whitespace from inputs

### GET /api/feedback
- [ ] Returns 200 status on success
- [ ] Returns empty array if no feedbacks
- [ ] Returns all feedback documents
- [ ] Includes count field
- [ ] Sorted by newest first (createdAt descending)
- [ ] Includes all fields (name, email, message, createdAt)

---

## MongoDB Verification

### Check data in MongoDB

```bash
# Connect to MongoDB
mongosh

# Switch to database
use feedback_app

# Show all feedbacks
db.feedbacks.find().pretty()

# Count feedbacks
db.feedbacks.countDocuments()

# Find by email
db.feedbacks.find({ email: "john@example.com" }).pretty()
```

---

## Automated Testing Script (Windows PowerShell)

```powershell
# Test POST endpoint
Write-Host "Testing POST /api/feedback..." -ForegroundColor Yellow
$body = @{
    name = "Test User"
    email = "test@example.com"
    message = "Automated test message"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:5000/api/feedback" `
    -Method Post `
    -Body $body `
    -ContentType "application/json"

Write-Host "Response:" -ForegroundColor Green
$response | ConvertTo-Json

# Test GET endpoint
Write-Host "`nTesting GET /api/feedback..." -ForegroundColor Yellow
$feedbacks = Invoke-RestMethod -Uri "http://localhost:5000/api/feedback" -Method Get

Write-Host "Total Feedbacks: $($feedbacks.count)" -ForegroundColor Green
$feedbacks.data | Format-Table name, email, message
```

---

## Status Code Reference

- **200 OK**: Request successful (GET)
- **201 Created**: Resource created successfully (POST)
- **400 Bad Request**: Validation error
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

---

Happy Testing! 🧪

