


import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const API = 'http://localhost:5000';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('companies');

  const [companies, setCompanies] = useState([]);
  const [hunters, setHunters] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [reports, setReports] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all data
  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [cRes, hRes, pRes, rRes] = await Promise.all([
          axios.get(`${API}/admin/companies`, { withCredentials: true }),
          axios.get(`${API}/admin/hunters`, { withCredentials: true }),
          axios.get(`${API}/admin/programs`, { withCredentials: true }),
          axios.get(`${API}/admin/reports`, { withCredentials: true }),
        ]);

        setCompanies(cRes.data.data || []);
        setHunters(hRes.data.data || []);
        setPrograms(pRes.data.data || []);
        setReports(rRes.data.data || []);
      } catch (err) {
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Actions
  const verifyCompany = async (id) => {
    await axios.put(`${API}/admin/companies/${id}`, {}, { withCredentials: true });
    setCompanies(companies.map(c => c._id === id ? { ...c, verified: true } : c));
  };

  const verifyHunter = async (id) => {
    await axios.put(`${API}/admin/hunters/${id}`, {}, { withCredentials: true });
    setHunters(hunters.map(h => h._id === id ? { ...h, verified: true } : h));
  };

  const toggleProgram = async (id, current) => {
    await axios.put(`${API}/admin/programs/${id}`, {}, { withCredentials: true });
    setPrograms(programs.map(p => p._id === id ? { ...p, isActive: !current } : p));
  };

  const deleteReport = async (id) => {
    if (!window.confirm('Delete this report?')) return;
    await axios.delete(`${API}/admin/reports/${id}`, { withCredentials: true });
    setReports(reports.filter(r => r._id !== id));
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4 mb-5">

        <h2 className="fw-bold mb-4">Admin Control Panel</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        {/* Tabs */}
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <button className={`nav-link ${activeTab === 'companies' ? 'active' : ''}`} onClick={() => setActiveTab('companies')}>
              🏢 Companies
            </button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === 'hunters' ? 'active' : ''}`} onClick={() => setActiveTab('hunters')}>
              🎯 Hunters
            </button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === 'programs' ? 'active' : ''}`} onClick={() => setActiveTab('programs')}>
              📋 Programs
            </button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === 'reports' ? 'active' : ''}`} onClick={() => setActiveTab('reports')}>
              ✅ Reports
            </button>
          </li>
        </ul>

        {/* Companies Tab */}
        {activeTab === 'companies' && (
          <div className="card shadow border-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Company Name</th>
                    <th>Website</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {companies.map(c => (
                    <tr key={c._id}>
                      <td className="fw-semibold">{c.comName}</td>
                      <td><a href={c.website} target="_blank" className="text-primary">{c.website}</a></td>
                      <td>
                        <span className={`badge ${c.verified ? 'bg-success' : 'bg-warning'}`}>
                          {c.verified ? 'Verified' : 'Pending'}
                        </span>
                      </td>
                      <td>
                        {!c.verified && <button className="btn btn-sm btn-success" onClick={() => verifyCompany(c._id)}>Verify</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Hunters Tab */}
        {activeTab === 'hunters' && (
          <div className="card shadow border-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Nick Name</th>
                    <th>Reputation</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {hunters.map(h => (
                    <tr key={h._id}>
                      <td className="fw-semibold">{h.nickName}</td>
                      <td><span className="badge bg-warning">⭐ {h.reputation}</span></td>
                      <td>
                        <span className={`badge ${h.verified ? 'bg-success' : 'bg-warning'}`}>
                          {h.verified ? 'Verified' : 'Pending'}
                        </span>
                      </td>
                      <td>
                        {!h.verified && <button className="btn btn-sm btn-success" onClick={() => verifyHunter(h._id)}>Verify</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Programs Tab with Filter */}
        {activeTab === 'programs' && (
          <div className="card shadow border-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {programs.map(p => (
                    <tr key={p._id}>
                      <td className="fw-semibold">{p.title}</td>
                      <td>
                        <span className={`badge ${p.isActive ? 'bg-success' : 'bg-secondary'}`}>
                          {p.isActive ? 'Active' : 'Paused'}
                        </span>
                      </td>
                      <td>
                        <button className={`btn btn-sm ${p.isActive ? 'btn-warning' : 'btn-success'}`} onClick={() => toggleProgram(p._id, p.isActive)}>
                          {p.isActive ? 'Pause' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="card shadow border-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Title</th>
                    <th>Severity</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map(r => (
                    <tr key={r._id}>
                      <td className="fw-semibold">{r.title}</td>
                      <td>
                        <span className={`badge ${r.severity === 'critical' ? 'bg-danger' : r.severity === 'high' ? 'bg-warning' : 'bg-info'}`}>
                          {r.severity}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${r.status === 'accepted' ? 'bg-success' : r.status === 'rejected' ? 'bg-danger' : 'bg-warning'}`}>
                          {r.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => deleteReport(r._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </>
  );
}

export default AdminDashboard;



