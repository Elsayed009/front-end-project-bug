

import { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../Context/AuthContext';

function Navbar() {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // تحديد الصفحات التي لا يظهر فيها البروفايل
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
          {/* لو في اللاندينج أو التسجيل أو مش مسجل: أظهر أزرار الدخول */}
          {(isLandingPage || isAuthPage || !user) ? (
            <>
              <Link to="/login" className="text-light text-decoration-none fw-medium px-2">Login</Link>
              <Link to="/register" className="btn btn-primary px-4 py-2 rounded-pill fw-bold shadow-sm">
                Get Started
              </Link>
            </>
          ) : (
            /* لو مسجل دخول وفي صفحة داخلية: أظهر الـ Dropdown */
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


// import { useContext } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar() {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const location = window.location; // استخدمنا window.location لضمان أدق
//   const currentPath = useLocation().pathname;

//   // 1. تحديد الصفحات اللي مش عايزين يظهر فيها بيانات المستخدم (حتى لو مسجل)
//   const isAuthPage = currentPath === '/login' || currentPath === '/register';
//   const isLandingPage = currentPath === '/';

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
//       setUser(null);
//       navigate('/');
//     } catch (err) {
//       console.error("Logout failed");
//     }
//   };

//   const getProfileRoute = () => {
//     if (!user) return '/';
//     return user.role === 'company' ? '/company' : '/hunter/profile';
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm" 
//          style={{ backgroundColor: '#0a0e17', borderBottom: '1px solid rgba(255,255,255,0.08)', zIndex: 1050 }}>
//       <div className="container">

//         {/* Logo */}
//         <Link to="/" className="navbar-brand fw-bold fs-4 d-flex align-items-center">
//           🛡️ <span className="ms-2">BugBounty</span>
//         </Link>

//         <div className="ms-auto d-flex align-items-center gap-3">
          
//           {/* الحالة الأولى: لو في صفحة اللاندينج أو التسجيل أو مش مسجل دخول */}
//           {(isLandingPage || isAuthPage || !user) ? (
//             <div className="d-flex align-items-center gap-3">
//               <Link to="/login" className="text-light text-decoration-none fw-medium hover-primary">Login</Link>
//               <Link to="/register" className="btn btn-primary px-4 py-2 rounded-pill fw-bold">Get Started</Link>
//             </div>
//           ) : (
//             /* الحالة الثانية: مسجل دخول وفي صفحة داخلية (Dashboard مثلاً) */
//             <div className="dropdown">
//               <button 
//                 className="btn btn-link text-light d-flex align-items-center gap-2 dropdown-toggle text-decoration-none border-0"
//                 type="button"
//                 id="userDropdown"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//               >
//                 <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" 
//                      style={{ width: '35px', height: '35px', fontWeight: 'bold' }}>
//                   {user.name.charAt(0).toUpperCase()}
//                 </div>
//                 <div className="d-none d-md-block text-start">
//                   <p className="mb-0 small fw-bold text-white lh-1">{user.name}</p>
//                   <small className="text-muted" style={{ fontSize: '10px' }}>{user.role.toUpperCase()}</small>
//                 </div>
//               </button>

//               <ul className="dropdown-menu dropdown-menu-end shadow-lg border-secondary border-opacity-25" 
//                   style={{ backgroundColor: '#0f1625', minWidth: '200px', marginTop: '10px' }}
//                   aria-labelledby="userDropdown">
//                 <li className="px-3 py-2 border-bottom border-secondary border-opacity-25 mb-2">
//                     <span className="text-muted small">Signed in as</span>
//                     <p className="text-white small mb-0 fw-bold">{user.email || user.name}</p>
//                 </li>
//                 <li>
//                   <Link to={getProfileRoute()} className="dropdown-item text-light py-2">
//                     👤 My Profile
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to={`/${user.role}`} className="dropdown-item text-light py-2">
//                     📊 Dashboard
//                   </Link>
//                 </li>
//                 <li><hr className="dropdown-divider bg-secondary" /></li>
//                 <li>
//                   <button onClick={handleLogout} className="dropdown-item text-danger py-2 fw-bold">
//                     🚪 Logout
//                   </button>
//                 </li>
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
// import { useContext } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar() {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const isLanding = location.pathname === '/';

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
//       setUser(null);
//       navigate('/');
//     } catch (err) {
//       console.error("Logout failed");
//     }
//   };

//   const getProfileRoute = () => {
//     if (!user) return '/';
//     return user.role === 'company' ? '/company' : user.role === 'hunter' ? '/hunter/profile' : '/';
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm" 
//          style={{ backgroundColor: '#0a0e17', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
//       <div className="container">

//         <Link to="/" className="navbar-brand fw-bold fs-4 d-flex align-items-center">
//           🛡️ <span className="ms-2">BugBounty</span>
//         </Link>

//         <div className="ms-auto d-flex align-items-center gap-4">

//           {isLanding ? (
//             // Landing Page Navbar
//             <>
//               <Link to="/login" className="text-light text-decoration-none fw-medium">Login</Link>
//               <Link to="/register" className="btn btn-primary px-4 py-2 fw-medium">Get Started</Link>
//             </>
//           ) : user ? (
//             // Logged-in Navbar
//             <div className="dropdown">
//               <button 
//                 className="btn btn-link text-light d-flex align-items-center gap-2 dropdown-toggle text-decoration-none"
//                 data-bs-toggle="dropdown"
//               >
//                 <div className="d-flex align-items-center">
//                   <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2" 
//                        style={{ width: '32px', height: '32px', fontSize: '15px' }}>
//                     {user.name.charAt(0).toUpperCase()}
//                   </div>
//                   <div>
//                     <span className="fw-medium">{user.name}</span>
//                     <span className="badge bg-secondary text-white ms-2 small">{user.role}</span>
//                   </div>
//                 </div>
//               </button>

//               <ul className="dropdown-menu dropdown-menu-end shadow" style={{ backgroundColor: '#0f1625' }}>
//                 <li><Link to={getProfileRoute()} className="dropdown-item text-light">👤 View Profile</Link></li>
//                 <li><Link to={`/${user.role}`} className="dropdown-item text-light">📊 Dashboard</Link></li>
//                 <li><hr className="dropdown-divider" /></li>
//                 <li>
//                   <button onClick={handleLogout} className="dropdown-item text-danger">Logout</button>
//                 </li>
//               </ul>
//             </div>
//           ) : (
//             // Not logged in (inside app)
//             <Link to="/login" className="btn btn-outline-light">Login</Link>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;



// import { useContext } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar() {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
//       setUser(null);
//       navigate('/');
//     } catch (err) {
//       console.error("Logout failed");
//     }
//   };

//   const getProfileRoute = () => {
//     if (!user) return '/';
//     return user.role === 'company' ? '/company' : 
//            user.role === 'hunter' ? '/hunter/profile' : '/';
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm" 
//          style={{ backgroundColor: '#0a0e17', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
//       <div className="container">

//         <Link to="/" className="navbar-brand fw-bold fs-4 d-flex align-items-center">
//           🛡️ <span className="ms-2">BugBounty</span>
//         </Link>

//         <div className="d-flex align-items-center ms-auto">

//           {!user ? (
//             <>
//               <Link to="/login" className="text-light text-decoration-none fw-medium me-3">Login</Link>
//               <Link to="/register" className="btn btn-primary px-4 py-2 fw-medium">Get Started</Link>
//             </>
//           ) : (
//             <div className="dropdown">
//               <button 
//                 className="btn btn-link text-light d-flex align-items-center gap-2 dropdown-toggle"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//                 style={{ border: 'none', background: 'transparent' }}
//               >
//                 <div className="d-flex align-items-center">
//                   <div 
//                     className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
//                     style={{ width: '32px', height: '32px', fontSize: '15px' }}
//                   >
//                     {user.name.charAt(0).toUpperCase()}
//                   </div>
//                   <div className="text-start">
//                     <div className="fw-medium">{user.name}</div>
//                     <div className="badge bg-secondary text-white small">{user.role}</div>
//                   </div>
//                 </div>
//               </button>

//               <ul className="dropdown-menu dropdown-menu-end shadow" style={{ backgroundColor: '#0f1625' }}>
//                 <li>
//                   <Link to={getProfileRoute()} className="dropdown-item text-light">
//                     👤 View Profile
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to={`/${user.role}`} className="dropdown-item text-light">
//                     📊 Dashboard
//                   </Link>
//                 </li>
//                 <li><hr className="dropdown-divider" /></li>
//                 <li>
//                   <button 
//                     onClick={handleLogout}
//                     className="dropdown-item text-danger"
//                   >
//                     Logout
//                   </button>
//                 </li>
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

// import { useContext } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar() {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
//       setUser(null);
//       navigate('/');
//     } catch (err) {
//       console.error("Logout failed");
//     }
//   };

//   const getProfileRoute = () => {
//     if (!user) return '/';
//     return user.role === 'company' ? '/company' : 
//            user.role === 'hunter' ? '/hunter/profile' : '/';
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm" 
//          style={{ backgroundColor: '#0a0e17', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
//       <div className="container">

//         {/* Logo */}
//         <Link to="/" className="navbar-brand fw-bold fs-4 d-flex align-items-center">
//           🛡️ <span className="ms-2">BugBounty</span>
//         </Link>

//         <div className="d-flex align-items-center">

//           {!user ? (
//             <>
//               <Link to="/login" className="text-light text-decoration-none fw-medium me-3">Login</Link>
//               <Link to="/register" className="btn btn-primary px-4 py-2 fw-medium">Get Started</Link>
//             </>
//           ) : (
//             <>
//               {/* Dashboard Link */}
//               <Link to={`/${user.role}`} className="text-light text-decoration-none fw-medium me-4">
//                 Dashboard
//               </Link>

//               {/* Dropdown Menu */}
//               <div className="dropdown">
//                 <button 
//                   className="btn btn-link text-light d-flex align-items-center gap-2 dropdown-toggle text-decoration-none"
//                   data-bs-toggle="dropdown"
//                   aria-expanded="false"
//                 >
//                   <div className="d-flex align-items-center">
//                     <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2" 
//                          style={{ width: '32px', height: '32px', fontSize: '15px' }}>
//                       {user.name.charAt(0).toUpperCase()}
//                     </div>
//                     <div>
//                       <span className="fw-medium">{user.name}</span>
//                       <span className="badge bg-secondary text-white ms-2 small">{user.role}</span>
//                     </div>
//                   </div>
//                 </button>

//                 <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 py-2" 
//                     style={{ backgroundColor: '#0f1625', minWidth: '220px' }}>
//                   <li>
//                     <Link to={getProfileRoute()} className="dropdown-item text-light py-2 px-4">
//                       👤 View Profile
//                     </Link>
//                   </li>
//                   <li><hr className="dropdown-divider mx-3 my-1" /></li>
//                   <li>
//                     <button onClick={handleLogout} className="dropdown-item text-danger fw-medium py-2 px-4">
//                       ⭍ Logout
//                     </button>
//                   </li>
//                 </ul>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

// import { useContext } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar() {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
//       setUser(null);
//       navigate('/');
//     } catch (err) {
//       console.error("Logout failed");
//     }
//   };

//   const getProfileRoute = () => {
//     if (!user) return '/';
//     return user.role === 'company' ? '/company' : 
//            user.role === 'hunter' ? '/hunter/profile' : '/';
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm" 
//          style={{ backgroundColor: '#0a0e17', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
//       <div className="container">

//         {/* Logo */}
//         <Link to="/" className="navbar-brand fw-bold fs-4 d-flex align-items-center">
//           🛡️ <span className="ms-2">BugBounty</span>
//         </Link>

//         <div className="d-flex align-items-center">

//           {!user ? (
//             <>
//               <Link to="/login" className="text-light text-decoration-none fw-medium me-3">Login</Link>
//               <Link to="/register" className="btn btn-primary px-4 py-2 fw-medium">Get Started</Link>
//             </>
//           ) : (
//             <div className="dropdown">

//               {/* Dropdown Trigger */}
//               <button 
//                 className="btn btn-link text-light d-flex align-items-center gap-2 text-decoration-none dropdown-toggle"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//               >
//                 <div className="d-flex align-items-center">
//                   <div 
//                     className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
//                     style={{ width: '32px', height: '32px', fontSize: '15px' }}
//                   >
//                     {user.name.charAt(0).toUpperCase()}
//                   </div>
//                   <div className="text-start">
//                     <span className="fw-medium">{user.name}</span>
//                     <span className="badge bg-secondary text-white ms-2 small text-uppercase">
//                       {user.role}
//                     </span>
//                   </div>
//                 </div>
//               </button>

//               {/* Improved Dropdown Menu */}
//               <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 py-2" 
//                   style={{ backgroundColor: '#0f1625', minWidth: '220px' }}>

//                 <li>
//                   <Link to={`/${user.role}`} className="dropdown-item d-flex align-items-center py-2 px-4 text-light">
//                     📊 <span className="ms-3">Dashboard</span>
//                   </Link>
//                 </li>

//                 <li>
//                   <Link to={getProfileRoute()} className="dropdown-item d-flex align-items-center py-2 px-4 text-light">
//                     👤 <span className="ms-3">View Profile</span>
//                   </Link>
//                 </li>

//                 <li><hr className="dropdown-divider mx-3 my-1" /></li>

//                 <li>
//                   <button 
//                     onClick={handleLogout}
//                     className="dropdown-item d-flex align-items-center py-2 px-4 text-danger fw-medium"
//                   >
//                     ⭍ <span className="ms-3">Logout</span>
//                   </button>
//                 </li>
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;



















// import { useContext } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar() {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
//       setUser(null);
//       navigate('/');
//     } catch (err) {
//       console.error("Logout failed");
//     }
//   };

//   // Profile route depending on user role
//   const getProfileRoute = () => {
//     if (!user) return '/';
//     if (user.role === 'company') return '/company/profile';
//     if (user.role === 'hunter') return '/hunter/profile';
//     return '/';
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm" 
//          style={{ backgroundColor: '#0a0e17', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
//       <div className="container">

//         {/* Logo - Always goes to Landing Page */}
//         <Link to="/" className="navbar-brand fw-bold fs-4 d-flex align-items-center">
//           🛡️ <span className="ms-2">BugBounty</span>
//         </Link>

//         <div className="d-flex align-items-center gap-4">

//           {!user ? (
//             // Not logged in
//             <>
//               <Link to="/login" className="text-light text-decoration-none fw-medium">Login</Link>
//               <Link to="/register" className="btn btn-primary px-4 py-2 fw-medium">Get Started</Link>
//             </>
//           ) : (
//             // Logged in → Dropdown Menu
//             <div className="dropdown">
//               <button 
//                 className="btn btn-link text-light d-flex align-items-center gap-2 text-decoration-none dropdown-toggle"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//               >
//                 {user.name}
//                 <span className="badge bg-secondary text-white small text-uppercase">
//                   {user.role}
//                 </span>
//               </button>

//               <ul className="dropdown-menu dropdown-menu-end shadow">
//                 <li>
//                   <Link to={`/${user.role}`} className="dropdown-item">
//                     📊 Dashboard
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to={getProfileRoute()} className="dropdown-item">
//                     👤 View Profile
//                   </Link>
//                 </li>
//                 <li><hr className="dropdown-divider" /></li>
//                 <li>
//                   <button 
//                     className="dropdown-item text-danger fw-medium"
//                     onClick={handleLogout}
//                   >
//                     Logout
//                   </button>
//                 </li>
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;













// import { useContext } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar() {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
//       setUser(null);
//       navigate('/');
//     } catch (err) {
//       console.error("Logout failed");
//     }
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm" 
//          style={{ 
//            backgroundColor: '#0a0e17', 
//            borderBottom: '1px solid rgba(255,255,255,0.08)',
//            padding: '14px 0'
//          }}>
//       <div className="container">
//         {/* Logo - Always goes to Landing */}
//         <Link to="/" className="navbar-brand d-flex align-items-center fw-semibold fs-4">
//           <span style={{ color: '#4f8ef7' }}>Bug</span>Bounty
//         </Link>

//         <div className="d-flex align-items-center gap-4">
//           {!user ? (
//             // Not logged in
//             <>
//               <Link to="/login" className="text-light text-decoration-none fw-medium">Login</Link>
//               <Link to="/register" className="btn btn-primary px-4 py-2 fw-medium">Get Started</Link>
//             </>
//           ) : (
//             // Logged in
//             <>
//               <Link to={`/${user.role}`} className="text-light text-decoration-none fw-medium">
//                 Dashboard
//               </Link>
              
//               <div className="dropdown">
//                 <button 
//                   className="btn btn-link text-light dropdown-toggle d-flex align-items-center gap-2 text-decoration-none"
//                   data-bs-toggle="dropdown"
//                 >
//                   {user.name}
//                   <span className="badge bg-secondary text-white small">{user.role}</span>
//                 </button>
//                 <ul className="dropdown-menu dropdown-menu-end">
//                   <li>
//                     <button className="dropdown-item text-danger fw-medium" onClick={handleLogout}>
//                       Logout
//                     </button>
//                   </li>
//                 </ul>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;





// import { useContext } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar({ isLanding = false }) {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, {
//         withCredentials: true
//       });
//       setUser(null);
//       navigate('/');
//     } catch (err) {
//       console.error("Logout failed:", err.message);
//     }
//   };

//   // ── Landing Navbar ──────────────────────────────
//   if (isLanding) {
//     return (
//       <nav style={{
//         display: 'flex', justifyContent: 'space-between', alignItems: 'center',
//         padding: '18px 48px',
//         borderBottom: '0.5px solid rgba(255,255,255,0.08)',
//         background: 'rgba(10,14,26,0.97)',
//         position: 'sticky', top: 0, zIndex: 100,
//         backdropFilter: 'blur(8px)'
//       }}>
//         <Link to="/" style={{ fontSize: 18, fontWeight: 500, color: '#fff', textDecoration: 'none' }}>
//           Bug<span style={{ color: '#4f8ef7' }}>Bounty</span>
//         </Link>
//         <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
//           <Link to="/login" style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, textDecoration: 'none' }}>
//             Login
//           </Link>
//           <Link to="/register" style={{
//             background: '#4f8ef7', color: '#fff', padding: '8px 20px',
//             borderRadius: 6, fontSize: 14, fontWeight: 500, textDecoration: 'none'
//           }}>
//             Get Started
//           </Link>
//         </div>
//       </nav>
//     );
//   }

//   // ── App Navbar ──────────────────────────────────
//   return (
//     <nav className="navbar navbar-dark px-4 py-3" style={{ background: '#0a0e1a', borderBottom: '0.5px solid rgba(255,255,255,0.08)' }}>
//       <Link to={user ? `/${user.role}` : '/'} style={{ fontSize: 17, fontWeight: 500, color: '#fff', textDecoration: 'none' }}>
//         Bug<span style={{ color: '#4f8ef7' }}>Bounty</span>
//       </Link>
//       <div className="d-flex align-items-center gap-3">
//         {user && (
//           <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>
//             {user.name}
//             <span style={{
//               background: 'rgba(79,142,247,0.15)', color: '#4f8ef7',
//               fontSize: 11, padding: '2px 10px', borderRadius: 20,
//               marginLeft: 8, border: '0.5px solid rgba(79,142,247,0.3)'
//             }}>
//               {user.role}
//             </span>
//           </span>
//         )}
//         <button
//           onClick={handleLogout}
//           style={{
//             background: 'transparent', color: 'rgba(255,255,255,0.6)',
//             border: '0.5px solid rgba(255,255,255,0.2)',
//             padding: '6px 16px', borderRadius: 6, fontSize: 13, cursor: 'pointer'
//           }}
//         >
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


// worked code origin



// import { useContext } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar({ isLanding = false }) {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
//       setUser(null);
//       navigate('/');
//     } catch (err) {
//       console.error("Logout failed");
//     }
//   };

//   if (isLanding) {
//     return (
//       <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
//         <div className="container">
//           <Link className="navbar-brand fw-bold fs-3" to="/">🛡️ BugBounty</Link>
//           <div className="d-flex gap-3">
//             <Link to="/login" className="btn btn-outline-light">Login</Link>
//             <Link to="/register" className="btn btn-primary">Register</Link>
//           </div>
//         </div>
//       </nav>
//     );
//   }

//   // Navbar عادي للـ logged in users
//   if (!user) return null;

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">
//       <div className="container">
//         <Link className="navbar-brand fw-bold fs-4" to={`/${user.role}`}>🛡️ BugBounty</Link>
//         {/* باقي الـ navbar كما هو في النسخة السابقة */}
//         {/* ... (نفس الكود القديم) */}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;











// import { Link } from 'react-router-dom';
// import Navbar from '../components/Navbar';

// function LandingPage() {
//   return (
//     <>
//       <Navbar />

//       {/* Hero Section with subtle motion */}
//       <header className="min-vh-100 d-flex align-items-center bg-dark text-white position-relative overflow-hidden">
//         <div className="container position-relative z-3">
//           <div className="row align-items-center">
//             <div className="col-lg-6">
//               <h1 className="display-3 fw-bold mb-4">
//                 Find bugs.<br />
//                 Earn rewards.<br />
//                 <span className="text-primary">Secure the web.</span>
//               </h1>
//               <p className="lead text-light mb-5 fs-5">
//                 The professional bug bounty platform connecting companies with 
//                 ethical hackers. Discover vulnerabilities, get paid, and help make the internet safer.
//               </p>

//               <div className="d-flex flex-wrap gap-3">
//                 <Link to="/register" className="btn btn-primary btn-lg px-5 py-3 fw-bold fs-5">
//                   Join as Hunter
//                 </Link>
//                 <Link to="/register" className="btn btn-outline-light btn-lg px-5 py-3 fw-bold fs-5">
//                   For Companies
//                 </Link>
//               </div>

//               <div className="mt-5 d-flex gap-5 text-muted">
//                 <div>
//                   <h4 className="fw-bold text-white">250+</h4>
//                   <small>Active Hunters</small>
//                 </div>
//                 <div>
//                   <h4 className="fw-bold text-white">18</h4>
//                   <small>Live Programs</small>
//                 </div>
//                 <div>
//                   <h4 className="fw-bold text-white">$124k</h4>
//                   <small>Paid This Month</small>
//                 </div>
//               </div>
//             </div>

//             <div className="col-lg-6 text-center mt-5 mt-lg-0">
//               <div className="bg-gradient p-4 rounded-4 shadow-lg">
//                 <img 
//                   src="https://images.unsplash.com/photo-1558494949-ef0d38d3f6b8?w=600" 
//                   alt="Bug Bounty Dashboard" 
//                   className="img-fluid rounded-3 shadow"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Background subtle elements */}
//         <div className="position-absolute top-0 end-0 opacity-10">
//           <div className="display-1 text-primary">🛡️</div>
//         </div>
//       </header>

//       {/* Trust Bar */}
//       <div className="py-3 bg-light border-bottom">
//         <div className="container">
//           <div className="text-center text-muted small">
//             Trusted by security teams at • Fintech • E-commerce • SaaS Companies
//           </div>
//         </div>
//       </div>

//       {/* How it Works */}
//       <section className="py-5">
//         <div className="container">
//           <div className="text-center mb-5">
//             <h2 className="fw-bold">How BugBounty Works</h2>
//             <p className="text-muted">Simple. Secure. Rewarding.</p>
//           </div>

//           <div className="row g-5">
//             <div className="col-md-4 text-center">
//               <div className="mb-4">
//                 <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mx-auto" style={{width: '80px', height: '80px', fontSize: '2rem'}}>
//                   1
//                 </div>
//               </div>
//               <h5 className="fw-bold">Companies Create Programs</h5>
//               <p className="text-muted">Define scope, set rewards, and open your systems to ethical hackers.</p>
//             </div>
//             <div className="col-md-4 text-center">
//               <div className="mb-4">
//                 <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mx-auto" style={{width: '80px', height: '80px', fontSize: '2rem'}}>
//                   2
//                 </div>
//               </div>
//               <h5 className="fw-bold">Hunters Find Vulnerabilities</h5>
//               <p className="text-muted">Test real applications, submit detailed reports, and earn money.</p>
//             </div>
//             <div className="col-md-4 text-center">
//               <div className="mb-4">
//                 <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mx-auto" style={{width: '80px', height: '80px', fontSize: '2rem'}}>
//                   3
//                 </div>
//               </div>
//               <h5 className="fw-bold">We Handle Everything</h5>
//               <p className="text-muted">Validation, payments, and reputation system — all managed professionally.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Final */}
//       <section className="py-5 bg-dark text-white text-center">
//         <div className="container py-5">
//           <h2 className="display-5 fw-bold mb-4">Ready to make the internet safer?</h2>
//           <Link to="/register" className="btn btn-primary btn-lg px-5 py-3 fs-5 fw-bold">
//             Start Your Journey Today
//           </Link>
//         </div>
//       </section>

//       <footer className="bg-light py-5">
//         <div className="container text-center text-muted">
//           © 2026 BugBounty Platform • Built for real security researchers and companies
//         </div>
//       </footer>
//     </>
//   );
// }

// export default LandingPage;

// import { useContext } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar({ isLanding = false }) {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
//       setUser(null);
//       navigate('/');
//     } catch (err) {
//       console.error("Logout failed");
//     }
//   };

//   if (isLanding) {
//     return (
//       <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
//         <div className="container">
//           <Link className="navbar-brand fw-bold fs-3" to="/">🛡️ BugBounty</Link>
//           <div className="d-flex gap-3">
//             <Link to="/login" className="btn btn-outline-light">Login</Link>
//             <Link to="/register" className="btn btn-primary">Register</Link>
//           </div>
//         </div>
//       </nav>
//     );
//   }

//   // Navbar عادي للـ logged in users
//   if (!user) return null;

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">
//       <div className="container">
//         <Link className="navbar-brand fw-bold fs-4" to={`/${user.role}`}>🛡️ BugBounty</Link>
//         {/* باقي الـ navbar كما هو في النسخة السابقة */}
//         {/* ... (نفس الكود القديم) */}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;






// import { useContext } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar() {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, { withCredentials: true });
//       setUser(null);
//       navigate('/login');
//     } catch (err) {
//       console.error("Logout failed");
//     }
//   };

//   if (!user) return null;

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">
//       <div className="container">
//         <Link className="navbar-brand fw-bold fs-4 d-flex align-items-center" to={`/${user.role}`}>
//           🛡️ <span className="ms-2">BugBounty</span>
//         </Link>

//         <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarNav">
//           <ul className="navbar-nav ms-auto align-items-center">
//             {/* Role-based Links */}
//             {user.role === 'company' && (
//               <>
//                 <li className="nav-item"><Link className="nav-link" to="/company">Dashboard</Link></li>
//                 <li className="nav-item"><Link className="nav-link" to="/create-program">+ New Program</Link></li>
//               </>
//             )}
//             {user.role === 'hunter' && (
//               <>
//                 <li className="nav-item"><Link className="nav-link" to="/hunter">Programs</Link></li>
//                 <li className="nav-item"><Link className="nav-link" to="/hunter/profile">My Profile</Link></li>
//               </>
//             )}
//             {user.role === 'admin' && (
//               <li className="nav-item"><Link className="nav-link" to="/admin">Admin Panel</Link></li>
//             )}

//             <li className="nav-item ms-3">
//               <span className="badge bg-primary fs-6 px-3 py-2">
//                 {user.name} <span className="text-uppercase">({user.role})</span>
//               </span>
//             </li>

//             <li className="nav-item ms-3">
//               <button onClick={handleLogout} className="btn btn-outline-light btn-sm px-4">
//                 Logout
//               </button>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;





// import { useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../Context/AuthContext';

// function Navbar() {
//   const { user, setUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await axios.post('http://localhost:5000/auth/logout', {}, {
//         withCredentials: true
//       });
//       setUser(null);
//       navigate('/login');
//     } catch (err) {
//       console.error("Logout failed:", err.message);
//     }
//   };

//   return (
//     <nav className="navbar navbar-dark bg-dark px-4">
//       <span className="navbar-brand fw-bold">🛡️ Bug Bounty</span>
//       <div className="d-flex align-items-center gap-3">
//         <span className="text-white">
//           {user?.name}
//           <span className="badge bg-secondary ms-2">{user?.role}</span>
//         </span>
//         <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;