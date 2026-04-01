

import { Routes, Route } from 'react-router-dom';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import HunterDashboard from './pages/HunterDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import CompanyReports from './pages/CompanyReports';
import ReportDetails from './pages/ReportDetails';
import CreateProgram from './pages/CreateProgram';
import CompleteCompanyProfile from './pages/CompleteCompanyProfile';
import EditProgram from './pages/EditProgram';
import HunterProfile from './pages/HunterProfile';
import SubmitReport from './pages/SubmitReport';

function App() {
  return (
    <div style={{ paddingTop: '76px' }}>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Hunter Routes */}
        <Route path="/hunter" element={
          <ProtectedRoute allowedRole="hunter">
            <HunterDashboard />
          </ProtectedRoute>
        } />

        <Route path="/hunter/profile" element={
          <ProtectedRoute allowedRole="hunter">
            <HunterProfile />
          </ProtectedRoute>
        } />

        <Route path="/hunter/submit-report/:id" element={
          <ProtectedRoute allowedRole="hunter">
            <SubmitReport />
          </ProtectedRoute>
        } />

        {/* Company Routes */}
        <Route path="/company" element={
          <ProtectedRoute allowedRole="company">
            <CompanyDashboard />
          </ProtectedRoute>
        } />

        <Route path="/complete-profile" element={
          <ProtectedRoute allowedRole="company">
            <CompleteCompanyProfile />
          </ProtectedRoute>
        } />

        <Route path="/create-program" element={
          <ProtectedRoute allowedRole="company">
            <CreateProgram />
          </ProtectedRoute>
        } />

        <Route path="/edit-program/:id" element={
          <ProtectedRoute allowedRole="company">
            <EditProgram />
          </ProtectedRoute>
        } />

        <Route path="/programs/:id/reports" element={
          <ProtectedRoute allowedRole="company">
            <CompanyReports />
          </ProtectedRoute>
        } />

        <Route path="/report/:id" element={
          <ProtectedRoute allowedRole="company">
            <ReportDetails />
          </ProtectedRoute>
        } />

        {/* Admin Route */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}

export default App;





