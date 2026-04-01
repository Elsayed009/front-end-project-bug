


import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

function LandingPage() {
  //get data from backend
  const [stats, setStats] = useState({
    hunters: 0,
    programs: 0,
    reports: 0
  });
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
          // get the true data
        const [hRes, pRes, rRes] = await Promise.all([
          axios.get('http://localhost:5000/admin/hunters', { withCredentials: true }),
          axios.get('http://localhost:5000/admin/programs', { withCredentials: true }),
          axios.get('http://localhost:5000/admin/reports', { withCredentials: true }),
        ]);
        setStats({
          hunters: hRes.data.data?.length || 0,
          programs: pRes.data.data?.length || 0,
          reports: rRes.data.data?.length || 0,
        });
      } catch (error) {
        console.log("Using placeholder stats (Auth required or server down)");
        // هنحط هنا شويةأرقام افتراضية لو السيرفر مش شغال //عشان المنظر ميبقاش وحش
        setStats({ hunters: 1400, programs: 620, reports: 4500 });
      } finally {
        setStatsLoading(false);
      }
    };
    fetchStats();
  }, []);

  // (Counter Animation) down bottom
  const AnimatedNumber = ({ target, suffix = '' }) => {
    const [current, setCurrent] = useState(0);
    useEffect(() => {
      if (target === 0) return;
      let start = 0;
      const duration = 1500; //   1.5 scoend
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCurrent(target);
          clearInterval(timer);
        } else {
          setCurrent(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }, [target]);
    return <>{current.toLocaleString()}{suffix}</>;
  };

  return (
    <div style={{ backgroundColor: '#0a0e17', minHeight: '100vh', color: 'white' }}>
      <Navbar />

      {/*Hero Section*/}
      <section 
        className="min-vh-100 d-flex align-items-center text-white position-relative"
        style={{ 
          background: 'linear-gradient(135deg, #0a0e17 0%, #1a2338 100%)',
          overflow: 'hidden'
        }}
      >
        <div className="container position-relative z-3">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="mb-3">
                <span className="badge bg-primary px-4 py-2 rounded-pill fs-6">
                  #1 Bug Bounty Platform
                </span>
              </div>

              <h1 className="display-3 fw-bold mb-4 lh-1">
                Discover vulnerabilities.<br />
                <span className="text-primary">Get rewarded.</span><br />
                Protect what matters.
              </h1>

              <p className="lead text-light opacity-75 fs-4 mb-5" style={{ maxWidth: '520px' }}>
                The trusted platform where top security researchers help companies 
                find and fix critical vulnerabilities — before the bad guys do.
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <Link 
                  to="/register" 
                  state={{ defaultRole: 'company' }}
                  className="btn btn-primary btn-lg px-5 py-3 fw-bold shadow-lg">
                  Start a Bounty Program
                </Link>
                <Link 
                  to="/register" 
                  className="btn btn-outline-light btn-lg px-5 py-3 fw-semibold fs-5"
                >
                  Become a Hunter
                </Link>
              </div>
            </div>

            <div className="col-lg-6 mt-5 mt-lg-0 text-center">
                <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" 
                alt="Security" 
                className="img-fluid rounded-4 shadow-lg"
                style={{ 
                  border: '1px solid rgba(255,255,255,0.1)',
                  position: 'relative',
                  zIndex: 5 
                }}
              />
            </div>
          </div>
        </div>
      </section>

    {/* Dynamic Stats Bar - Modern Professional Version */}
      <div className="py-5" style={{ backgroundColor: '#05080f', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div className="row text-center g-4">
            
            {/* Hunters Stat */}
            <div className="col-md-4">
              <div className="p-4 rounded-4" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="display-4 d-block mb-2" style={{ filter: 'drop-shadow(0 0 10px rgba(13, 110, 253, 0.5))' }}> 🥷 </span>
                <span className="text-secondary fw-bold text-uppercase ls-wide mb-2 d-block" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>Security Researchers</span>
                <h3 className="display-4 fw-black text-white mb-1" style={{ fontWeight: '900' }}>
                  {statsLoading ? '...' : <AnimatedNumber target={stats.hunters} suffix="+" />}
                </h3>
                <p className="fw-medium mb-0" style={{ color: '#70d8ff', fontSize: '0.9rem', opacity: '0.9' }}>Global elite talent pool</p>
              </div>
            </div>

            {/* Programs Stat */}
            <div className="col-md-4">
              <div className="p-4 rounded-4" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="display-4 d-block mb-2" style={{ filter: 'drop-shadow(0 0 10px rgba(13, 110, 253, 0.5))' }}> 🚀 </span>
                <span className="text-secondary fw-bold text-uppercase ls-wide mb-2 d-block" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>Active Programs</span>
                <h3 className="display-4 fw-black text-white mb-1" style={{ fontWeight: '900' }}>
                  {statsLoading ? '...' : <AnimatedNumber target={stats.programs} />}
                </h3>
                <p className="fw-medium mb-0" style={{ color: '#70d8ff', fontSize: '0.9rem', opacity: '0.9' }}>Trusted by top companies</p>
              </div>
            </div>

            {/* Reports Stat */}
            <div className="col-md-4">
              <div className="p-4 rounded-4" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0) 100%)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="display-4 d-block mb-2" style={{ filter: 'drop-shadow(0 0 10px rgba(13, 110, 253, 0.5))' }}> 🏆 </span>
                <span className="text-secondary fw-bold text-uppercase ls-wide mb-2 d-block" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>Vulnerabilities Found</span>
                <h3 className="display-4 fw-black text-white mb-1" style={{ fontWeight: '900' }}>
                  {statsLoading ? '...' : <AnimatedNumber target={stats.reports} suffix="+" />}
                </h3>
                <p className="fw-medium mb-0" style={{ color: '#70d8ff', fontSize: '0.9rem', opacity: '0.9' }}>Valid & fixed security bugs</p>
              </div>
            </div>

          </div>
        </div>
      </div>

{/* platformYard section */}
      <section className="py-5" style={{ background: '#080c18' }}>
        <div className="container py-5">
            <div className="text-center mb-5">
                <h6 className="text-primary text-uppercase fw-bold">Platform</h6>
                <h2 className="display-5 fw-bold">Everything you need to secure your product</h2>
            </div>
            <div className="row g-4 flex 1">
                {[
                    { icon: '🔐', title: 'Verified hunters', desc: 'Every researcher is reviewed before accessing your program scope.' },
                    { icon: '⚡', title: 'Fast triage', desc: 'Reports reviewed and categorized by severity within 24 hours.' },
                    { icon: '💰', title: 'Pay on results', desc: 'Set your own reward tiers. Only pay for validated reports.' }
                ].map((f, i) => (
                    <div key={i} className="col-md-4">
                        <div className="p-4 rounded-4 h-100" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                            <div className="fs-1 mb-3">{f.icon}</div>
                            <h4 className="fw-bold mb-3">{f.title}</h4>
                            <p className="text-muted">{f.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/*  Final platfromyard section  */}
      <section className="py-5 bg-black text-center">
        <div className="container py-5">
          <h2 className="display-5 fw-bold mb-3">Ready to level up your security?</h2>
          <p className="fs-5 text-light opacity-75 mb-4">
            Join the platform trusted by the world's most security-conscious companies.
          </p>
          <div className="d-flex gap-3 justify-content-center">
            <Link to="/register" className="btn btn-primary btn-lg px-5 py-3 fw-bold fs-5">
                Get Started — Free to Join
            </Link>
            <Link to="/login" className="btn btn-outline-light btn-lg px-5 py-3 fw-bold fs-5">
                Login to Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 bg-black border-top border-secondary border-opacity-25">
        <div className="container d-flex justify-content-between align-items-center text-muted">
            <p className="mb-0">© 2026 BugBounty Platform</p>
            <p className="mb-0">Built for security excellence by dev: ELsayed</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;


