import { useEffect, useState } from 'react'
import { createTask } from '../api/taskApi'

function TaskForm({
  tasks,
  setTasks,
  selectedDate = ''
}) {
  const [task, setTask] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [category, setCategory] = useState('College')
  const [dueDate, setDueDate] = useState(selectedDate)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setDueDate(selectedDate)
  }, [selectedDate])

  async function handleAddTask() {
    const cleanTask = task.trim()

    if (!cleanTask) {
      setError('Please enter a task title')
      return
    }

    try {
      setLoading(true)
      setError('')

      const newTask = {
        title: cleanTask,
        description: '',
        category,
        priority,
        dueDate: dueDate || null
      }

      const savedTask = await createTask(newTask)

      setTasks([
        savedTask,
        ...tasks
      ])

      setTask('')
      setPriority('Medium')
      setCategory('College')

      if (!selectedDate) {
        setDueDate('')
      }
    } catch (error) {
      console.error(
        'Error creating task:',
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
        setError(
          'Your session has expired. Please login again.'
        )
      } else {
        setError(
          error.message ||
            'Failed to create task. Make sure the server is running.'
        )
      }
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e) {
    if (
      e.key === 'Enter' &&
      !e.shiftKey &&
      !loading
    ) {
      e.preventDefault()
      handleAddTask()
    }
  }

  return (
    <div className="task-form">

      <div className="form-heading">
        <div>
          <h2>
            Add New Task
          </h2>

          <p>
            Create a task and keep track
            of your progress.
          </p>
        </div>
      </div>

      {error && (
        <div className="auth-error">
          {error}
        </div>
      )}

      <div className="task-input-row">

        <input
          type="text"
          placeholder="What needs to be done?"
          value={task}
          onChange={(e) => {
            setTask(e.target.value)

            if (error) {
              setError('')
            }
          }}
          onKeyDown={handleKeyDown}
          disabled={loading}
          maxLength={150}
        />

        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }
          disabled={loading}
        >
          <option value="High">
            High
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="Low">
            Low
          </option>
        </select>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          disabled={loading}
        >
          <option value="College">
            College
          </option>

          <option value="Project">
            Project
          </option>

          <option value="Fitness">
            Fitness
          </option>

          <option value="Personal">
            Personal
          </option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) =>
            setDueDate(e.target.value)
          }
          disabled={loading}
        />

        <button
          type="button"
          className="primary-button"
          onClick={handleAddTask}
          disabled={loading}
        >
          {loading
            ? 'Adding...'
            : '+ Add Task'}
        </button>

      </div>

    </div>
  )
}

export default TaskForm