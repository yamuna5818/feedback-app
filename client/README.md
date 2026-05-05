# React Frontend Client

This is a React.js frontend application built with Vite.

## Features

- React 18 with modern hooks
- Vite for fast development and building
- Axios for API requests
- React Router DOM for routing
- Proxy configuration for backend API

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will run on [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
client/
├── public/          # Static assets
├── src/
│   ├── App.jsx      # Main App component
│   ├── App.css      # App styles
│   ├── main.jsx     # Entry point
│   └── index.css    # Global styles
├── index.html       # HTML template
├── vite.config.js   # Vite configuration
└── package.json     # Dependencies
```

## API Integration

The app is configured to proxy API requests to `http://localhost:5000`. All requests to `/api/*` will be forwarded to the backend server.

