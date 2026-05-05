import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import FeedbackForm from './components/FeedbackForm';
import ViewFeedbacks from './components/ViewFeedbacks';
import './App.css';

function Navigation() {
  const location = useLocation();

  return (
    <nav className="navbar" >
      <div className="nav-container">
        <div className="nav-logo">
          <h2>Feedback App</h2>
        </div>
        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Submit Feedback
          </Link>
          <Link 
            to="/view-feedbacks" 
            className={`nav-link ${location.pathname === '/view-feedbacks' ? 'active' : ''}`}
          >
            View All Feedbacks
          </Link>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<FeedbackForm />} />
          <Route path="/view-feedbacks" element={<ViewFeedbacks />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
