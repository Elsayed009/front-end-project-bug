

import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext';
import Navbar from '../components/Navbar';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [activeTab, setActiveTab] = useState('hunter'); // hunter | company | admin
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { checkAuth } = useContext(AuthContext);
  const location = useLocation();

  // if user clicked "Start a Bounty Program" from Landing then open Company tab
  useEffect(() => {
    if (location.state?.defaultRole === 'company') { 
      setActiveTab('company');
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    //init endpoint for more fast
    let endpoint = '/auth/register';
    let role = 'hunter';

    if (activeTab === 'company') role = 'company';
    else if (activeTab === 'admin') {
      endpoint = '/auth/admin-register';
      role = 'admin';
    }

    const payload = { ...formData, role };

    try {
      await axios.post(`http://localhost:5000${endpoint}`, payload, {
        withCredentials: true
      });

      await checkAuth();

      if (activeTab === 'admin') navigate('/admin');
      else if (activeTab === 'company') navigate('/complete-profile');
      else navigate('/hunter');
    } catch (err) {
      setError(err.response?.data?.msg || 
               err.response?.data?.errors?.join(' | ') || 
               'An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow border-0 rounded-4">
              <div className="card-body p-5">

                <h2 className="text-center fw-bold mb-4">Create Your Account</h2>

                {/*tabs*/}
                <ul className="nav nav-tabs nav-justified mb-5 border-0">
                  <li className="nav-item">
                    <button 
                      className={`nav-link ${activeTab === 'hunter' ? 'active' : ''} fw-medium`}
                      onClick={() => setActiveTab('hunter')}>
                      🎯 Hunter
                    </button>
                  </li>
                  <li className="nav-item">
                    <button 
                      className={`nav-link ${activeTab === 'company' ? 'active' : ''} fw-medium`}
                      onClick={() => setActiveTab('company')}>
                      🏢 Company
                    </button>
                  </li>
                  <li className="nav-item">
                    <button 
                      className={`nav-link ${activeTab === 'admin' ? 'active' : ''} fw-medium`}
                      onClick={() => setActiveTab('admin')}>
                      🛡️ Admin <span className="badge bg-danger ms-1 small">Dev</span>
                    </button>
                  </li>
                </ul>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      {activeTab === 'company' ? 'Company Name' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="form-control form-control-lg"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-lg"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">Password</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control form-control-lg"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg w-100 fw-semibold py-3"
                    disabled={loading}
                  >
                    {loading ? 'Creating Account...' : 
                      activeTab === 'hunter' ? 'Register as Researcher' :
                      activeTab === 'company' ? 'Register as Company' :
                      'Register as Admin (Dev Only)'}
                  </button>
                </form>

                <div className="text-center mt-4 text-muted">
                  Already have an account?{' '}
                  <Link to="/login" className="text-primary fw-semibold text-decoration-none">
                    Login here
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;


