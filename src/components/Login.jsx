import { useState } from 'react'

function Login({ onLogin, onShowRegister }) {

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [error, setError] =
    useState('')

  const [loading, setLoading] =
    useState(false)


  async function handleSubmit(e) {

    e.preventDefault()

    setError('')

    if (!email || !password) {

      setError(
        'Please enter email and password'
      )

      return
    }


    try {

      setLoading(true)

      const response =
        await fetch(
          'https://task-manager-backend-5f0c.onrender.com/api/auth/login',
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json'
            },

            body: JSON.stringify({
              email,
              password
            })
          }
        )


      const data =
        await response.json()


      if (!response.ok) {

        throw new Error(
          data.message ||
          'Login failed'
        )

      }


      localStorage.setItem(
        'task-manager-token',
        data.token
      )

      localStorage.setItem(
        'task-manager-user',
        JSON.stringify(data.user)
      )


      onLogin(data.user)

    } catch (error) {

      setError(
        error.message
      )

    } finally {

      setLoading(false)

    }

  }


  return (

    <div className="auth-page">

      <div className="auth-card">

        <h1>
          Welcome Back
        </h1>

        <p>
          Login to manage your tasks.
        </p>


        <form
          onSubmit={handleSubmit}
        >

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />


          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />


          {error && (

            <div className="auth-error">
              {error}
            </div>

          )}


          <button
            type="submit"
            disabled={loading}
          >

            {loading
              ? 'Logging in...'
              : 'Login'}

          </button>

        </form>


        <p className="auth-switch">

          Don't have an account?

          <button
            type="button"
            onClick={onShowRegister}
          >
            Register
          </button>

        </p>

      </div>

    </div>

  )

}

export default Login