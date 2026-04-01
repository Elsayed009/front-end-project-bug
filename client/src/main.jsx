import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'; //   CSS 
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; //to mk the Dropdown work we should import js min
import { AuthProvider } from './Context/AuthContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider> 
         {/* wraper */}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)