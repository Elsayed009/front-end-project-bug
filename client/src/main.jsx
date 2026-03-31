import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'; // عشان الـ CSS يشتغل
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // عشان الـ Dropdown تشتغلimport '../src/App.css' // تأكد إن السطر ده موجود أو ضيفه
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