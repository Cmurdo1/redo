import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './components/LoginPage'
import Dashboard from './components/Dashboard'
import BotManager from './components/BotManager'
import AIAnalysis from './components/AIAnalysis'
import Portfolio from './components/Portfolio'
import Settings from './components/Settings'
import Layout from './components/Layout'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('trademeista_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = (username, password) => {
    // Simple authentication logic (in real app, this would be API call)
    if (username === 'Crowmeista' && password === 'Not70day317ch!') {
      const userData = { username, loginTime: new Date().toISOString() }
      setUser(userData)
      setIsAuthenticated(true)
      localStorage.setItem('trademeista_user', JSON.stringify(userData))
      return true
    }
    return false
  }

  const handleLogout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('trademeista_user')
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <Router>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/bot-manager" element={<BotManager />} />
          <Route path="/ai-analysis" element={<AIAnalysis />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

