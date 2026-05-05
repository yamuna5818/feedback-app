import express from 'express';
import Feedback from '../models/Feedback.js';

const router = express.Router();

// POST - Create new feedback
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false,
        error: 'All fields are required (name, email, message)' 
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false,
        error: 'Invalid email format' 
      });
    }

    // Create new feedback
    const newFeedback = new Feedback({
      name,
      email,
      message
    });

    // Save to database
    const savedFeedback = await newFeedback.save();

    res.status(201).json({ 
      success: true,
      message: 'Feedback sent successfully',
      data: savedFeedback 
    });

  } catch (error) {
    console.error('Error creating feedback:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to submit feedback. Please try again.' 
    });
  }
});

// GET - Retrieve all feedbacks
router.get('/', async (req, res) => {
  try {
    // Fetch all feedbacks sorted by creation date (newest first)
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });

    res.status(200).json({ 
      success: true,
      count: feedbacks.length,
      data: feedbacks 
    });

  } catch (error) {
    console.error('Error fetching feedbacks:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to retrieve feedbacks' 
    });
  }
});

// GET - Retrieve single feedback by ID (optional)
router.get('/:id', async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({ 
        success: false,
        error: 'Feedback not found' 
      });
    }

    res.status(200).json({ 
      success: true,
      data: feedback 
    });

  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to retrieve feedback' 
    });
  }
});

export default router;

