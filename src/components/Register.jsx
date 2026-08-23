import { useState } from 'react'

function Register({
  onRegister,
  onShowLogin
}) {

  const [name, setName] =
    useState('')

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [confirmPassword, setConfirmPassword] =
    useState('')

  const [error, setError] =
    useState('')

  const [loading, setLoading] =
    useState(false)


  async function handleSubmit(e) {

    e.preventDefault()

    setError('')


    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }


    if (!email.trim()) {
      setError('Please enter your email.')
      return
    }


    if (!password) {
      setError('Please enter a password.')
      return
    }


    if (password.length < 6) {
      setError(
        'Password must be at least 6 characters.'
      )
      return
    }


    if (password !== confirmPassword) {
      setError(
        'Passwords do not match.'
      )
      return
    }


    try {

      setLoading(true)


      const response =
        await fetch(
         'https://task-manager-backend-5f0c.onrender.com/api/auth/register',
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json'
            },

            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              password
            })
          }
        )


      let data = {}

      try {
        data = await response.json()
      } catch {
        data = {}
      }


      if (!response.ok) {

        throw new Error(
          data.message ||
          'Registration failed.'
        )

      }


      if (data.token) {

        localStorage.setItem(
          'task-manager-token',
          data.token
        )

      }


      if (data.user) {

        localStorage.setItem(
          'task-manager-user',
          JSON.stringify(data.user)
        )

        onRegister(data.user)

      } else {

        onRegister(data)

      }


    } catch (error) {

      console.error(
        'Registration error:',
        error
      )

      setError(
        error.message ||
        'Registration failed.'
      )

    } finally {

      setLoading(false)

    }

  }


  return (

    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-header">

          <h1>
            Create Account
          </h1>

          <p>
            Create your Task Manager account
          </p>

        </div>


        {error && (

          <div className="auth-error">
            {error}
          </div>

        )}


        <form
          onSubmit={handleSubmit}
          className="auth-form"
        >

          <div className="form-group">

            <label>
              Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              disabled={loading}
            />

          </div>


          <div className="form-group">

            <label>
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              disabled={loading}
            />

          </div>


          <div className="form-group">

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              disabled={loading}
            />

          </div>


          <div className="form-group">

            <label>
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
              disabled={loading}
            />

          </div>


          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >

            {loading
              ? 'Creating Account...'
              : 'Create Account'
            }

          </button>

        </form>


        <div className="auth-footer">

          <span>
            Already have an account?
          </span>

          <button
            type="button"
            className="auth-link"
            onClick={onShowLogin}
            disabled={loading}
          >
            Login
          </button>

        </div>

      </div>

    </div>

  )

}

export default Register