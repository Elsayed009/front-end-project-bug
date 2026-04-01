import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

function CompanyReports() {
  const { id } = useParams(); // Program ID
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch all reports related to this program
    const fetchReports = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:5000/reports/report/${id}`, {
          withCredentials: true
        });
        setReports(res.data.data);
      } catch (err) {
        setError(err.response?.data?.msg || "No reports found for this program");
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, [id]);

  const updateStatus = async (reportId, newStatus) => {
    try {
      // Endpoint for company to accept/reject report
      await axios.put(`http://localhost:5000/reports/report/company/${reportId}`, 
        { status: newStatus }, 
        { withCredentials: true }
      );
      // Refresh local state to show updated status
      setReports(reports.map(r => r._id === reportId ? { ...r, status: newStatus } : r));
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        
        {/* Show Spinner while    */}
        {loading ? (
          <div className="d-flex flex-column justify-content-center align-items-center" style={{ height: '60vh' }}>
            <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <h5 className="text-muted fw-light">Loading program reports...</h5>
          </div>
        ) : (
          /* Show Content once loading is false */
          <>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="fw-bold">Program Reports</h2>
              <Link to="/company" className="btn btn-outline-secondary">
                <i className="bi bi-arrow-left me-2"></i>Dashboard
              </Link>
            </div>

            {/* error handling */}
            {error ? (
              <div className="alert alert-info text-center py-4 shadow-sm border-0">
                <i className="bi bi-info-circle fs-4 d-block mb-2"></i>
                {error}
              </div>
            ) : (
              <div className="table-responsive bg-white shadow-sm p-3 rounded-4 border">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Title</th>
                      <th>Severity</th>
                      <th>Status</th>
                      <th>Submitted At</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.map((report) => (
                      <tr key={report._id}>
                        <td>
                          <Link to={`/report-details/${report._id}`} className="text-decoration-none fw-bold text-dark">
                            {report.title}
                          </Link>
                        </td>
                        <td>
                          <span className={`badge px-3 py-2 ${report.severity === 'critical' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                            {report.severity.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <span className={`badge rounded-pill px-3 ${report.status === 'accepted' ? 'bg-success' : report.status === 'rejected' ? 'bg-danger' : 'bg-info text-dark'}`}>
                            {report.status}
                          </span>
                        </td>
                        <td className="text-muted small">
                          {new Date(report.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                          {/* Only show action buttons if report is still pending */}
                          {report.status === 'pending' && (
                            <div className="btn-group shadow-sm">
                              <button 
                                onClick={() => updateStatus(report._id, 'accepted')} 
                                className="btn btn-sm btn-success px-3"
                              >
                                Accept
                              </button>
                              <button 
                                onClick={() => updateStatus(report._id, 'rejected')} 
                                className="btn btn-sm btn-danger px-3"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

export default CompanyReports;