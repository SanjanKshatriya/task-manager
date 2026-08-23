import { useEffect, useState } from 'react'

function Profile({ user, onUserUpdate }) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [bio, setBio] = useState(
    'Information Science student and developer.'
  )
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setName(user?.name || '')
    setEmail(user?.email || '')
  }, [user])

  function handleEdit() {
    setName(user?.name || '')
    setEmail(user?.email || '')
    setError('')
    setSuccess('')
    setEditing(true)
  }

  async function handleSave() {
    setError('')
    setSuccess('')

    if (!name.trim() || !email.trim()) {
      setError('Name and email are required')
      return
    }

    try {
      setLoading(true)

      const token = localStorage.getItem(
        'task-manager-token'
      )

      if (!token) {
        throw new Error('Authentication required')
      }

      const response = await fetch(
        'http://localhost:5000/api/auth/profile',
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim()
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to update profile'
        )
      }

      localStorage.setItem(
        'task-manager-user',
        JSON.stringify(data.user)
      )

      setName(data.user.name)
      setEmail(data.user.email)
      setSuccess('Profile updated successfully')
      setEditing(false)

      if (onUserUpdate) {
        onUserUpdate(data.user)
      }
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  function handleCancel() {
    setName(user?.name || '')
    setEmail(user?.email || '')
    setError('')
    setSuccess('')
    setEditing(false)
  }

  return (
    <div className="profile-page">
      <div className="page-header">
        <div>
          <h1>Profile</h1>
          <p>
            Manage your personal information.
          </p>
        </div>
      </div>

      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {name
              ? name.charAt(0).toUpperCase()
              : 'U'}
          </div>

          <div>
            <h2>{name || 'User'}</h2>
            <p>Information Science</p>
          </div>
        </div>

        {success && (
          <div className="profile-success">
            {success}
          </div>
        )}

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        {!editing ? (
          <>
            <div className="profile-info">
              <div>
                <span>Email</span>
                <strong>
                  {email || 'Not available'}
                </strong>
              </div>

              <div>
                <span>About</span>
                <strong>{bio}</strong>
              </div>
            </div>

            <button
              className="primary-button"
              onClick={handleEdit}
            >
              Edit Profile
            </button>
          </>
        ) : (
          <div className="profile-form">
            <label>Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <label>Bio</label>

            <textarea
              value={bio}
              onChange={(e) =>
                setBio(e.target.value)
              }
            />

            <div className="profile-actions">
              <button
                className="primary-button"
                onClick={handleSave}
                disabled={loading}
              >
                {loading
                  ? 'Saving...'
                  : 'Save Changes'}
              </button>

              <button
                onClick={handleCancel}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile