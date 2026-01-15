import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import CommuterLogin from './CommuterLogin.jsx'
import Register from './Register.jsx'
import CommonHome from './CommonHome.jsx'
import HomePage from './HomePage.jsx'
import RoutePage from './RoutePage.jsx'
import NotificationPage from './NotificationPage.jsx'
import IssuesPage from './IssuesPage.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import './index.css'

function App() {
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    console.log('🎯 handleLogin FUNCTION CALLED!')
    console.log('📥 Received userData:', userData)
    
    try {
      setUser(userData)
      console.log('✅ setUser called with:', userData)
      console.log('🎉 Login process completed successfully!')
      
    } catch (error) {
      console.error('❌ ERROR in handleLogin:', error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen">
          <Routes>
            <Route 
              path="/login" 
              element={
                user ? <Navigate to="/home" replace /> : <CommuterLogin onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/register" 
              element={<Register onRegistered={handleLogin} />} 
            />
            <Route 
              path="/home" 
              element={
                user ? <CommonHome user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                user ? <HomePage user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />
              } 
            />
            <Route 
              path="/routes" 
              element={
                user ? <RoutePage user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />
              } 
            />
            <Route 
              path="/notifications" 
              element={
                user ? <NotificationPage user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />
              } 
            />
            <Route 
              path="/issues" 
              element={
                user ? <IssuesPage user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />
              } 
            />
            <Route 
              path="/" 
              element={<Navigate to="/login" replace />} 
            />
          </Routes>
        </div>
      </Router>
    </ErrorBoundary>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
