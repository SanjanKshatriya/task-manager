import { useMemo, useState } from 'react'
import TaskForm from './taskform'
import TaskList from './tasklist'

function Tasks({ tasks, setTasks }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filteredTasks = useMemo(() => {
    const searchText = search.trim().toLowerCase()

    return tasks.filter((task) => {
      const title = task.title?.toLowerCase() || ''
      const description = task.description?.toLowerCase() || ''
      const category = task.category?.toLowerCase() || ''

      const matchesSearch =
        !searchText ||
        title.includes(searchText) ||
        description.includes(searchText) ||
        category.includes(searchText)

      if (!matchesSearch) {
        return false
      }

      if (filter === 'All') {
        return true
      }

      if (filter === 'Completed') {
        return task.completed === true
      }

      if (filter === 'Pending') {
        return task.completed !== true
      }

      return task.priority === filter
    })
  }, [tasks, search, filter])

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length

  const pendingCount =
    tasks.length - completedCount

  return (
    <div className="tasks-page">

      <div className="page-header">
        <div>
          <h1>My Tasks</h1>

          <p>
            Manage and track everything
            you need to get done.
          </p>
        </div>

        <div className="task-count">
          {tasks.length}{' '}
          {tasks.length === 1 ? 'Task' : 'Tasks'}
        </div>
      </div>

      <div className="task-toolbar">

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >
          <option value="All">
            All Tasks
          </option>

          <option value="Pending">
            Pending ({pendingCount})
          </option>

          <option value="Completed">
            Completed ({completedCount})
          </option>

          <option value="High">
            High Priority
          </option>

          <option value="Medium">
            Medium Priority
          </option>

          <option value="Low">
            Low Priority
          </option>
        </select>

      </div>

      <TaskForm
        tasks={tasks}
        setTasks={setTasks}
      />

      <div className="my-tasks-heading">
        <h2 className="my-tasks-title">
          My Tasks
        </h2>

        <span className="task-result-count">
          {filteredTasks.length} shown
        </span>
      </div>

      <TaskList
        tasks={filteredTasks}
        setTasks={setTasks}
      />

    </div>
  )
}

export default Tasks