

import { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../Context/AuthContext';

function Navbar() {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // non profile pages
  const isLandingPage = location.pathname === '/';
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
      setUser(null);
      navigate('/');
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const getProfileRoute = () => {
    if (!user) return '/';
    return user.role === 'company' ? '/company' : '/hunter/profile';
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm" 
         style={{ 
           backgroundColor: '#0a0e17', 
           borderBottom: '1px solid rgba(255,255,255,0.08)',
           zIndex: 2000,
           top: 0,
           left: 0,
           right: 0,
           margin: 0
         }}>
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold fs-4 d-flex align-items-center">
          🛡️ <span className="ms-2">BugBounty</span>
        </Link>

        <div className="ms-auto d-flex align-items-center gap-3">
{/* // login boutons in the pages and if not user */}
          {(isLandingPage || isAuthPage || !user) ? (
            <>
              <Link to="/login" className="text-light text-decoration-none fw-medium px-2">Login</Link>
              <Link to="/register" className="btn btn-primary px-4 py-2 rounded-pill fw-bold shadow-sm">
                Get Started
              </Link>
            </>
          ) : (
            /*    if login show  Dropdown */
            <div className="dropdown">
              <button 
                className="btn btn-link text-light d-flex align-items-center gap-2 dropdown-toggle text-decoration-none border-0"
                type="button"
                id="userDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" 
                     style={{ width: '35px', height: '35px', fontWeight: 'bold' }}>
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <div className="d-none d-md-block text-start">
                  <p className="mb-0 small fw-bold text-white lh-1">{user.name}</p>
                  <small className="text-muted" style={{ fontSize: '10px' }}>{user.role?.toUpperCase()}</small>
                </div>
              </button>

              <ul className="dropdown-menu dropdown-menu-end shadow-lg border-secondary border-opacity-25" 
                  style={{ backgroundColor: '#0f1625', minWidth: '220px', marginTop: '10px' }}
                  aria-labelledby="userDropdown">
                <li className="px-3 py-3 border-bottom border-secondary border-opacity-25 mb-2">
                    <span className="text-muted d-block" style={{ fontSize: '11px' }}>Signed in as</span>
                    <p className="text-white small mb-0 fw-bold text-truncate">{user.email || user.name}</p>
                </li>
                <li>
                  <Link to={getProfileRoute()} className="dropdown-item text-light py-2 px-3">
                    👤 My Profile
                  </Link>
                </li>
                <li>
                  <Link to={`/${user.role}`} className="dropdown-item text-light py-2 px-3">
                    📊 Dashboard
                  </Link>
                </li>
                <li><hr className="dropdown-divider bg-secondary" /></li>
                <li>
                  <button onClick={handleLogout} className="dropdown-item text-danger py-2 px-3 fw-bold">
                    🚪 Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
