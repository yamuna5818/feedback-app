# Node.js + Express + MongoDB Backend Server

A RESTful API server built with Node.js, Express, and MongoDB.

## Features

- Express.js for server framework
- MongoDB with Mongoose ODM
- CORS enabled
- Environment variables with dotenv
- RESTful API endpoints
- Error handling middleware
- User model with validation

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)

### Installation

```bash
npm install
```

### Configuration

1. Copy `.env` file and update the MongoDB connection string:
   - For local MongoDB: `mongodb://localhost:27017/myapp`
   - For MongoDB Atlas: Get your connection string from Atlas dashboard

2. Update other environment variables as needed

### Running the Server

#### Development Mode (with auto-restart)

```bash
npm run dev
```

#### Production Mode

```bash
npm start
```

The server will run on [http://localhost:5000](http://localhost:5000)

## API Endpoints

### Root
- `GET /` - Server status and available endpoints

### Users
- `GET /api` - Test API connection
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Example User Object

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

## Project Structure

```
server/
├── models/
│   └── User.js          # User model schema
├── routes/
│   └── api.js           # API routes
├── server.js            # Main server file
├── .env                 # Environment variables
├── .gitignore          # Git ignore file
└── package.json        # Dependencies
```

## MongoDB Setup

### Local MongoDB
1. Install MongoDB on your system
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/myapp`

### MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env` file

## Testing the API

You can test the API using tools like:
- Postman
- Thunder Client (VS Code extension)
- curl commands
- Your React frontend application

### Example curl commands:

```bash
# Get all users
curl http://localhost:5000/api/users

# Create a user
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","age":30}'

# Get single user
curl http://localhost:5000/api/users/{user_id}

# Update user
curl -X PUT http://localhost:5000/api/users/{user_id} \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","age":31}'

# Delete user
curl -X DELETE http://localhost:5000/api/users/{user_id}
```

