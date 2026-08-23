function Sidebar({
  activePage,
  setActivePage,
  user,
  onLogout
}) {

  const mainItems = [
    {
      name: 'Dashboard',
      icon: '▦'
    },
    {
      name: 'Tasks',
      icon: '✓'
    },
    {
      name: 'Calendar',
      icon: '□'
    },
    {
      name: 'Categories',
      icon: '◈'
    }
  ]


  const accountItems = [
    {
      name: 'Profile',
      icon: '○'
    },
    {
      name: 'Settings',
      icon: '⚙'
    }
  ]


  function handleNavigation(page) {
    setActivePage(page)
  }


  return (

    <aside className="sidebar">


      {/* =========================
          LOGO
      ========================= */}

      <div className="sidebar-logo">

        <div className="logo-icon">
          ✓
        </div>

        <h2>
          TaskFlow
        </h2>

      </div>


      <nav>


        {/* =========================
            WORKSPACE
        ========================= */}

        <h3>
          WORKSPACE
        </h3>


        <ul>

          {mainItems.map((item) => (

            <li
              key={item.name}
            >

              <button
                className={
                  activePage === item.name
                    ? 'sidebar-link active'
                    : 'sidebar-link'
                }

                onClick={() =>
                  handleNavigation(
                    item.name
                  )
                }
              >

                <span className="sidebar-icon">
                  {item.icon}
                </span>

                <span>
                  {item.name}
                </span>

              </button>

            </li>

          ))}

        </ul>


        <div className="sidebar-divider"></div>


        {/* =========================
            ACCOUNT
        ========================= */}

        <h3>
          ACCOUNT
        </h3>


        <ul>

          {accountItems.map((item) => (

            <li
              key={item.name}
            >

              <button
                className={
                  activePage === item.name
                    ? 'sidebar-link active'
                    : 'sidebar-link'
                }

                onClick={() =>
                  handleNavigation(
                    item.name
                  )
                }
              >

                <span className="sidebar-icon">
                  {item.icon}
                </span>

                <span>
                  {item.name}
                </span>

              </button>

            </li>

          ))}

        </ul>

      </nav>


      {/* =========================
          USER
      ========================= */}

      <div className="sidebar-user">

        <div className="user-avatar">

          {user?.name
            ? user.name
                .charAt(0)
                .toUpperCase()
            : 'U'
          }

        </div>


        <div>

          <strong>
            {user?.name || 'User'}
          </strong>

          <span>
            Student
          </span>

        </div>

      </div>


      {/* =========================
          LOGOUT
      ========================= */}

      <button
        className="sidebar-logout"
        onClick={onLogout}
      >

        <span>
          ↪
        </span>

        Logout

      </button>


    </aside>

  )

}


export default Sidebar