import express from 'express';

const router = express.Router();

// Health check route
router.get('/', (req, res) => {
  res.json({ 
    message: 'API is working!',
    version: '1.0.0',
    status: 'healthy'
  });
});

export default router;

