function Categories({ tasks = [] }) {

  const categories = [
    {
      name: 'College',
      icon: '🎓'
    },
    {
      name: 'Project',
      icon: '💻'
    },
    {
      name: 'Fitness',
      icon: '🏋️'
    },
    {
      name: 'Personal',
      icon: '👤'
    }
  ]


  return (

    <div className="categories-page">

      {/* HEADER */}

      <div className="page-header">

        <div>

          <h1>
            Categories
          </h1>

          <p>
            Organize your tasks by
            different areas of life.
          </p>

        </div>

      </div>


      {/* CATEGORY GRID */}

      <div className="category-grid">

        {categories.map((category) => {

          const categoryTasks =
            tasks.filter(
              (task) =>
                task.category ===
                category.name
            )


          const completed =
            categoryTasks.filter(
              (task) =>
                task.completed === true
            ).length


          const pending =
            categoryTasks.length -
            completed


          const percentage =
            categoryTasks.length === 0
              ? 0
              : Math.round(
                  (completed /
                    categoryTasks.length) *
                  100
                )


          return (

            <div
              className="category-card"
              key={category.name}
            >

              {/* TOP */}

              <div className="category-top">

                <div className="category-icon">
                  {category.icon}
                </div>

                <span className="category-count">
                  {categoryTasks.length}
                </span>

              </div>


              {/* CATEGORY NAME */}

              <h2>
                {category.name}
              </h2>


              {/* STATS */}

              <div className="category-stats">

                <span>
                  {completed} completed
                </span>

                <span>
                  {pending} pending
                </span>

              </div>


              {/* PROGRESS */}

              <div className="category-progress">

                <div
                  style={{
                    width:
                      `${percentage}%`
                  }}
                />

              </div>


              <div className="category-percentage">

                {percentage}% complete

              </div>


              {/* TASKS */}

              {categoryTasks.length === 0 ? (

                <div className="empty-category">

                  No tasks yet

                </div>

              ) : (

                <ul>

                  {categoryTasks
                    .slice(0, 4)
                    .map((task) => (

                      <li
                        key={task._id}
                        className={
                          task.completed
                            ? 'completed'
                            : ''
                        }
                      >

                        <span>

                          {task.completed
                            ? '✓'
                            : '○'}

                        </span>

                        <span className="category-task-title">

                          {task.title}

                        </span>

                      </li>

                    ))}

                </ul>

              )}


              {/* MORE TASKS */}

              {categoryTasks.length > 4 && (

                <small className="more-category-tasks">

                  +{categoryTasks.length - 4}
                  {' '}more tasks

                </small>

              )}

            </div>

          )

        })}

      </div>

    </div>

  )

}

export default Categories