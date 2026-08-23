function Dashboard({ tasks = [] }) {
  const completedTasks = tasks.filter((task) => task.completed);
  const pendingTasks = tasks.length - completedTasks.length;

  function getLastSevenDays() {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - i);
      days.push(date);
    }
    return days;
  }

  const dailyActivity = getLastSevenDays().map((date) => {
    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);

    const createdTasks = tasks.filter((task) => {
      if (!task.createdAt) return false;
      const createdDate = new Date(task.createdAt);
      return createdDate >= date && createdDate < nextDay;
    });

    const completedToday = tasks.filter((task) => {
      if (!task.completedAt) return false;
      const completedDate = new Date(task.completedAt);
      return completedDate >= date && completedDate < nextDay;
    });

    const total = createdTasks.length;
    const completed = completedToday.length;

    const percentage =
      total === 0 ? 0 : Math.min(Math.round((completed / total) * 100), 100);

    return {
      date,
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      total,
      completed,
      percentage,
    };
  });

  const recentTasks = [...tasks]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 5);

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1>Welcome back!</h1>
          <p>Here's what's happening with your tasks today.</p>
        </div>
      </div>

      <section className="dashboard-stats">
        <div className="stat-card">
          <p>Total Tasks</p>
          <h2>{tasks.length}</h2>
        </div>

        <div className="stat-card">
          <p>Completed Tasks</p>
          <h2>{completedTasks.length}</h2>
        </div>

        <div className="stat-card">
          <p>Pending Tasks</p>
          <h2>{pendingTasks}</h2>
        </div>
      </section>

      <section className="activity-section">
        <div className="activity-card">
          <div className="activity-header">
            <div>
              <h2>Daily Activity</h2>
              <p>Your task completion over the last 7 days</p>
            </div>
          </div>

          <div className="activity-chart">
            {dailyActivity.map((day) => (
              <div
                className="activity-day"
                key={day.date.toISOString()}
              >
                <div className="activity-bar-container">
                  <div
                    className="activity-bar"
                    style={{
                      height: `${Math.max(day.percentage, 4)}%`,
                    }}
                    title={`${day.percentage}% completed`}
                  >
                    <span>{day.percentage}%</span>
                  </div>
                </div>

                <strong>{day.day}</strong>
                <small>
                  {day.completed}/{day.total}
                </small>
              </div>
            ))}
          </div>
        </div>

        <div className="completion-card">
          <h2>Completion Table</h2>
          <p>Daily task completion</p>

          <div className="completion-table">
            <div className="table-header">
              <span>Day</span>
              <span>Tasks</span>
              <span>Done</span>
              <span>Rate</span>
            </div>

            {dailyActivity.map((day) => (
              <div
                className="table-row"
                key={day.date.toISOString()}
              >
                <span>{day.day}</span>
                <span>{day.total}</span>
                <span>{day.completed}</span>
                <span className="completion-rate">
                  {day.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="recent-tasks">
        <div className="section-header">
          <div>
            <h2>Recent Tasks</h2>
            <p>Your latest tasks</p>
          </div>
        </div>

        {recentTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✓</div>
            <h3>No tasks yet</h3>
            <p>Go to Tasks and add your first task.</p>
          </div>
        ) : (
          <ul>
            {recentTasks.map((task) => (
              <li
                key={task._id}
                className={task.completed ? 'completed' : ''}
              >
                <span className="recent-task-status">
                  {task.completed ? '☑' : '☐'}
                </span>

                <span className="recent-task-title">
                  {task.title}
                </span>

                <small
                  className={`priority ${
                    task.priority
                      ? task.priority.toLowerCase()
                      : 'medium'
                  }`}
                >
                  {task.priority || 'Medium'}
                </small>

                <small className="category">
                  {task.category || 'Personal'}
                </small>

                {task.dueDate && (
                  <small className="due-date">
                    Due:{' '}
                    {new Date(task.dueDate).toLocaleDateString(
                      'en-IN',
                      {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      }
                    )}
                  </small>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
