
import { useEffect, useState } from 'react'

import Sidebar from './components/sidebar'
import Dashboard from './components/dashboard'
import Tasks from './components/tasks'
import Calendar from './components/calendar'
import Categories from './components/categories'
import Profile from './components/profile'
import Settings from './components/settings'
import Login from './components/Login'
import Register from './components/Register'

import { getTasks } from './api/taskApi'

import './App.css'

function App() {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('task-manager-user')

    if (!savedUser) {
      return null
    }

    try {
      return JSON.parse(savedUser)
    } catch {
      return null
    }
  })

  const [showRegister, setShowRegister] = useState(false)

  const [activePage, setActivePage] =
    useState('Dashboard')

  const [tasks, setTasks] =
    useState([])

  const [loadingTasks, setLoadingTasks] =
    useState(true)

  const [darkMode, setDarkMode] =
    useState(() => {
      const savedMode =
        localStorage.getItem(
          'task-manager-dark-mode'
        )

      return savedMode === 'true'
    })


  useEffect(() => {

    async function fetchTasks() {

      try {

        setLoadingTasks(true)

        const data = await getTasks()

        setTasks(data)

      } catch (error) {

        console.error(
          'Error fetching tasks:',
          error
        )

        if (
          error.message ===
            'Authentication required' ||
          error.message ===
            'Invalid authorization format' ||
          error.message ===
            'Invalid or expired token'
        ) {
          handleLogout()
        }

      } finally {

        setLoadingTasks(false)

      }

    }

    if (user) {
      fetchTasks()
    } else {
      setTasks([])
      setLoadingTasks(false)
    }

  }, [user])


  useEffect(() => {

    localStorage.setItem(
      'task-manager-dark-mode',
      darkMode
    )

  }, [darkMode])


  function handleLogin(loggedInUser) {

    setUser(loggedInUser)
    setActivePage('Dashboard')

  }

function handleRegister(registeredUser) {

  setUser(registeredUser)
  setShowRegister(false)
  setActivePage('Dashboard')

}


  function handleLogout() {

    localStorage.removeItem(
      'task-manager-token'
    )

    localStorage.removeItem(
      'task-manager-user'
    )

    setUser(null)
    setTasks([])
    setActivePage('Dashboard')

  }


  function renderPage() {

    if (activePage === 'Dashboard') {

      return (
        <Dashboard
          tasks={tasks}
        />
      )

    }


    if (activePage === 'Tasks') {

      if (loadingTasks) {

        return (
          <div className="loading-message">
            Loading tasks...
          </div>
        )

      }

      return (
        <Tasks
          tasks={tasks}
          setTasks={setTasks}
        />
      )

    }


    if (activePage === 'Calendar') {

      return (
        <Calendar
          tasks={tasks}
          setTasks={setTasks}
        />
      )

    }


    if (activePage === 'Categories') {

      return (
        <Categories
          tasks={tasks}
        />
      )

    }


    if (activePage === 'Profile') {

      return (
      <Profile
  user={user}
  onUserUpdate={setUser}
/>
      )

    }


    if (activePage === 'Settings') {

      return (
        <Settings
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      )

    }


    return (
      <Dashboard
        tasks={tasks}
      />
    )

  }


  if (!user) {

    if (showRegister) {

      return (
        <Register
          onRegister={handleRegister}
          onShowLogin={() =>
            setShowRegister(false)
          }
        />
      )

    }

    return (
      <Login
        onLogin={handleLogin}
        onShowRegister={() =>
          setShowRegister(true)
        }
      />
    )

  }


  return (
    <div
      className={darkMode ? 'app dark' : 'app'}
    >

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        user={user}
        onLogout={handleLogout}
      />

      <main className="main-content">

        {renderPage()}

      </main>

    </div>
  )

}

export default App

