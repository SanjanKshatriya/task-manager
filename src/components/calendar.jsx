import { useState } from 'react'
import { createTask } from '../api/taskApi'

function Calendar({ tasks, setTasks }) {

  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)

  const [taskName, setTaskName] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [category, setCategory] = useState('College')

  const [showForm, setShowForm] = useState(false)

  // -----------------------------
  // Calendar calculations
  // -----------------------------

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const monthName = currentDate.toLocaleString('default', {
    month: 'long'
  })

  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const firstDay = new Date(year, month, 1).getDay()

  const previousMonth = () => {
    setCurrentDate(
      new Date(year, month - 1, 1)
    )
  }

  const nextMonth = () => {
    setCurrentDate(
      new Date(year, month + 1, 1)
    )
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  // -----------------------------
  // Select date
  // -----------------------------

  const handleDateClick = (day) => {

    const date = new Date(
      year,
      month,
      day
    )

    setSelectedDate(date)

    setShowForm(true)
  }

  // -----------------------------
  // Format date
  // -----------------------------

  const formatDate = (date) => {

    if (!date) return ''

    const yearValue = date.getFullYear()

    const monthValue =
      String(date.getMonth() + 1).padStart(2, '0')

    const dayValue =
      String(date.getDate()).padStart(2, '0')

    return `${yearValue}-${monthValue}-${dayValue}`
  }

  // -----------------------------
  // Get tasks for selected date
  // -----------------------------

  const selectedDateTasks = tasks.filter(task => {

    if (!task.dueDate || !selectedDate) {
      return false
    }

    return task.dueDate.slice(0, 10) ===
      formatDate(selectedDate)

  })

  // -----------------------------
  // Create task
  // -----------------------------

  const handleCreateTask = async (e) => {

    e.preventDefault()

    if (!taskName.trim()) {
      alert('Please enter a task name')
      return
    }

    if (!selectedDate) {
      alert('Please select a date')
      return
    }

    const newTask = {

      title: taskName,

      description,

      category,

      priority,

      dueDate: formatDate(selectedDate)

    }

    try {

      const savedTask =
        await createTask(newTask)

      setTasks([
        savedTask,
        ...tasks
      ])

      // Reset form
      setTaskName('')
      setDescription('')
      setPriority('Medium')
      setCategory('College')

      setShowForm(false)

    } catch (error) {

      console.error(
        'Error creating task:',
        error
      )

      alert('Failed to create task')

    }

  }

  // -----------------------------
  // Check today's date
  // -----------------------------

  const isToday = (day) => {

    const today = new Date()

    return (
      today.getDate() === day &&
      today.getMonth() === month &&
      today.getFullYear() === year
    )

  }

  // -----------------------------
  // Generate calendar days
  // -----------------------------

  const calendarDays = []

  // Empty spaces before month starts
  for (let i = 0; i < firstDay; i++) {

    calendarDays.push(
      <div
        key={`empty-${i}`}
        className="calendar-day empty"
      />
    )

  }

  // Actual days
  for (
    let day = 1;
    day <= daysInMonth;
    day++
  ) {

    const dateString =
      `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    const dayTasks =
      tasks.filter(task => {

        if (!task.dueDate) {
          return false
        }

        return task.dueDate.slice(0, 10) === dateString

      })

    const selected =
      selectedDate &&
      formatDate(selectedDate) === dateString

    calendarDays.push(

      <div
        key={day}
        className={`calendar-day
          ${isToday(day) ? 'today' : ''}
          ${selected ? 'selected' : ''}
        `}
        onClick={() =>
          handleDateClick(day)
        }
      >

        <div className="calendar-day-number">
          {day}
        </div>

        <div className="calendar-task-list">

          {dayTasks.slice(0, 3).map((task, index) => (

            <div
              key={task._id || index}
              className={`calendar-task ${task.priority?.toLowerCase()}`}
            >
              {task.title}
            </div>

          ))}

          {dayTasks.length > 3 && (

            <div className="more-tasks">
              +{dayTasks.length - 3} more
            </div>

          )}

        </div>

      </div>

    )

  }

  return (

    <div className="calendar-page">

      {/* ================= HEADER ================= */}

      <div className="calendar-header">

        <div>

          <h1>Calendar</h1>

          <p>
            Organize your tasks by date
          </p>

        </div>

        <button
          className="today-button"
          onClick={goToToday}
        >
          Today
        </button>

      </div>


      {/* ================= CALENDAR CARD ================= */}

      <div className="calendar-card">

        {/* Calendar navigation */}

        <div className="calendar-navigation">

          <button
            className="calendar-nav-button"
            onClick={previousMonth}
          >
            ‹
          </button>

          <h2>
            {monthName} {year}
          </h2>

          <button
            className="calendar-nav-button"
            onClick={nextMonth}
          >
            ›
          </button>

        </div>


        {/* Week names */}

        <div className="calendar-weekdays">

          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>

        </div>


        {/* Calendar */}

        <div className="calendar-grid">

          {calendarDays}

        </div>

      </div>


      {/* ================= SELECTED DATE SECTION ================= */}

      {selectedDate && (

        <div className="calendar-bottom">

          {/* Date information */}

          <div className="selected-date-card">

            <div className="selected-date-header">

              <div>

                <h2>
                  {selectedDate.toLocaleDateString(
                    'default',
                    {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric'
                    }
                  )}
                </h2>

                <p>
                  {selectedDateTasks.length}
                  {' '}
                  {selectedDateTasks.length === 1
                    ? 'task'
                    : 'tasks'}
                </p>

              </div>

              <button
                className="add-task-button"
                onClick={() =>
                  setShowForm(!showForm)
                }
              >
                {showForm
                  ? 'Close'
                  : '+ Add Task'}
              </button>

            </div>


            {/* ================= TASK LIST ================= */}

            {selectedDateTasks.length === 0 ? (

              <div className="no-tasks">

                <div className="empty-icon">
                  📅
                </div>

                <h3>
                  No tasks for this day
                </h3>

                <p>
                  Add a task to get started.
                </p>

              </div>

            ) : (

              <div className="selected-task-list">

                {selectedDateTasks.map(
                  (task, index) => (

                    <div
                      className="selected-task"
                      key={
                        task._id || index
                      }
                    >

                      <div>

                        <h3>
                          {task.title}
                        </h3>

                        {task.description && (

                          <p>
                            {task.description}
                          </p>

                        )}

                      </div>

                      <span
                        className={`priority-badge ${task.priority?.toLowerCase()}`}
                      >
                        {task.priority}
                      </span>

                    </div>

                  )
                )}

              </div>

            )}

          </div>


          {/* ================= ADD TASK FORM ================= */}

          {showForm && (

            <div className="calendar-form-card">

              <div className="calendar-form-header">

                <div>

                  <h2>
                    Create Task
                  </h2>

                  <p>
                    Add a task for this date
                  </p>

                </div>

                <button
                  className="close-form"
                  onClick={() =>
                    setShowForm(false)
                  }
                >
                  ×
                </button>

              </div>


              <form
                onSubmit={handleCreateTask}
              >

                {/* Task name */}

                <div className="form-group">

                  <label>
                    Task Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter task name"
                    value={taskName}
                    onChange={(e) =>
                      setTaskName(e.target.value)
                    }
                  />

                </div>


                {/* Description */}

                <div className="form-group">

                  <label>
                    Description
                  </label>

                  <textarea
                    placeholder="Enter description"
                    value={description}
                    onChange={(e) =>
                      setDescription(
                        e.target.value
                      )
                    }
                  />

                </div>


                {/* Priority */}

                <div className="form-row">

                  <div className="form-group">

                    <label>
                      Priority
                    </label>

                    <select
                      value={priority}
                      onChange={(e) =>
                        setPriority(
                          e.target.value
                        )
                      }
                    >

                      <option>
                        Low
                      </option>

                      <option>
                        Medium
                      </option>

                      <option>
                        High
                      </option>

                    </select>

                  </div>


                  {/* Category */}

                  <div className="form-group">

                    <label>
                      Category
                    </label>

                    <select
                      value={category}
                      onChange={(e) =>
                        setCategory(
                          e.target.value
                        )
                      }
                    >

                      <option>
                        College
                      </option>

                      <option>
                        Personal
                      </option>

                      <option>
                        Work
                      </option>

                      <option>
                        Health
                      </option>

                      <option>
                        Other
                      </option>

                    </select>

                  </div>

                </div>


                {/* Selected date */}

                <div className="selected-date-display">

                  <span>
                    Due Date
                  </span>

                  <strong>
                    {formatDate(
                      selectedDate
                    )}
                  </strong>

                </div>


                {/* Buttons */}

                <div className="form-actions">

                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() =>
                      setShowForm(false)
                    }
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="create-button"
                  >
                    Create Task
                  </button>

                </div>

              </form>

            </div>

          )}

        </div>

      )}

    </div>

  )

}

export default Calendar