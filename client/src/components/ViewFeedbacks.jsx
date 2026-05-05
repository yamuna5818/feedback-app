import { useState, useEffect } from 'react';
import axios from 'axios';
import './ViewFeedbacks.css';

const ViewFeedbacks = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.get('http://localhost:5000/api/feedback');
      
      if (response.data.success) {
        setFeedbacks(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
      setError('Failed to load feedbacks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="view-feedbacks-container" >
      <div className="feedbacks-header">
        <h1 className="feedbacks-title">All Feedbacks</h1>
        <p className="feedbacks-subtitle">View all submitted feedbacks</p>
        <button onClick={fetchFeedbacks} className="refresh-btn">
          Refresh
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading feedbacks...</p>
        </div>
      ) : feedbacks.length === 0 ? (
        <div className="no-feedback-container">
          <div className="no-feedback-card">
            <svg 
              className="no-feedback-icon" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" 
              />
            </svg>
            <h2>No Feedback</h2>
            <p>There are no feedbacks submitted yet.</p>
          </div>
        </div>
      ) : (
        <div className="table-container">
          <div className="feedbacks-count">
            Total Feedbacks: <span>{feedbacks.length}</span>
          </div>
          <div className="table-wrapper">
            <table className="feedbacks-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {feedbacks.map((feedback, index) => (
                  <tr key={feedback._id}>
                    <td>{index + 1}</td>
                    <td>{feedback.name}</td>
                    <td>{feedback.email}</td>
                    <td className="message-cell">{feedback.message}</td>
                    <td className="date-cell">{formatDate(feedback.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewFeedbacks;

