import { useState } from 'react'

function Settings({
  darkMode,
  setDarkMode
}) {

  const [notifications, setNotifications] =
    useState(true)

  const [reminders, setReminders] =
    useState(true)

  return (
    <div className="settings-page">

      <div className="page-header">

        <div>
          <h1>Settings</h1>

          <p>
            Customize your TaskFlow
            experience.
          </p>
        </div>

      </div>

      <div className="settings-card">

        <div className="settings-section">

          <h3>
            Appearance
          </h3>

          <div className="setting-item">

            <div>
              <strong>
                Dark Mode
              </strong>

              <p>
                Use a darker appearance.
              </p>
            </div>

            <label className="switch">

              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) =>
                  setDarkMode(
                    e.target.checked
                  )
                }
              />

              <span></span>

            </label>

          </div>

        </div>

        <div className="settings-section">

          <h3>
            Notifications
          </h3>

          <div className="setting-item">

            <div>
              <strong>
                Notifications
              </strong>

              <p>
                Receive task notifications.
              </p>
            </div>

            <label className="switch">

              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) =>
                  setNotifications(
                    e.target.checked
                  )
                }
              />

              <span></span>

            </label>

          </div>

          <div className="setting-item">

            <div>
              <strong>
                Task Reminders
              </strong>

              <p>
                Get reminders for upcoming tasks.
              </p>
            </div>

            <label className="switch">

              <input
                type="checkbox"
                checked={reminders}
                onChange={(e) =>
                  setReminders(
                    e.target.checked
                  )
                }
              />

              <span></span>

            </label>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Settings