

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

function HunterDashboard() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const response = await axios.get('http://localhost:5000/programs/active');
        setPrograms(response.data.data);
      } catch (err) {
        setError(err.response?.data?.msg || "Failed to load programs");
      } finally {
        setLoading(false);
      }
    };
    fetchPrograms();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold">Available Bug Bounty Programs</h2>
            <p className="text-muted">Find vulnerabilities and earn rewards</p>
          </div>
          <Link to="/hunter/profile" className="btn btn-outline-primary">👤 My Profile</Link>
        </div>

        {error && <div className="alert alert-warning">{error}</div>}

        {loading ? (
          <div className="text-center mt-5">
            <div className="spinner-border text-primary" role="status"></div>
          </div>
        ) : programs.length === 0 ? (
          <div className="text-center p-5 border rounded bg-light">
            <h4>No active programs right now</h4>
            <p className="text-muted">Check back later!</p>
          </div>
        ) : (
          <div className="row g-4">
            {programs.map(prog => (
              <div className="col-md-4" key={prog._id}>
                <div className="card h-100 shadow-sm border-0 hover-shadow">
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between">
                      <h5 className="card-title fw-bold">{prog.title}</h5>
                      <span className="badge bg-success">Active</span>
                    </div>
                    <p className="card-text text-muted">{prog.description}</p>

                    <div className="mt-auto">
                      <div className="d-flex gap-2 flex-wrap mb-3">
                        {['low','medium','high','critical'].map(level => (
                          <span key={level} className="badge bg-light text-dark">
                            {level}: ${prog.rewards[level]}
                          </span>
                        ))}
                      </div>
                      <Link to={`/hunter/submit-report/${prog._id}`} className="btn btn-primary w-100">
                        Submit Report
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default HunterDashboard;





