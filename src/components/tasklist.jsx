import { useState } from 'react'
import {
  updateTask,
  deleteTask
} from '../api/taskApi'

function TaskList({
  tasks,
  setTasks
}) {

  const [editingId, setEditingId] =
    useState(null)

  const [editingTask, setEditingTask] =
    useState('')

  const [deletingId, setDeletingId] =
    useState(null)

  const [savingId, setSavingId] =
    useState(null)

  const [updatingId, setUpdatingId] =
    useState(null)


  // =========================
  // COMPLETE / UNCOMPLETE
  // =========================

  async function handleTaskComplete(task) {

    if (
      updatingId === task._id ||
      deletingId === task._id ||
      savingId === task._id
    ) {
      return
    }

    try {

      setUpdatingId(task._id)

      const completed =
        !task.completed

      const completedAt =
        completed
          ? new Date().toISOString()
          : null


      const updatedTask =
        await updateTask(
          task._id,
          {
            completed,
            completedAt
          }
        )


      setTasks((currentTasks) =>
        currentTasks.map(
          (currentTask) =>
            currentTask._id ===
            updatedTask._id
              ? updatedTask
              : currentTask
        )
      )

    } catch (error) {

      console.error(
        'Error updating task:',
        error
      )

      alert(
        error.message ||
        'Failed to update task'
      )

    } finally {

      setUpdatingId(null)

    }

  }


  // =========================
  // DELETE
  // =========================

  async function handleDeleteTask(id) {

    if (
      deletingId === id ||
      updatingId === id ||
      savingId === id
    ) {
      return
    }


    const confirmed =
      window.confirm(
        'Are you sure you want to delete this task?'
      )


    if (!confirmed) {
      return
    }


    try {

      setDeletingId(id)


      await deleteTask(id)


      setTasks((currentTasks) =>
        currentTasks.filter(
          (task) =>
            task._id !== id
        )
      )


      if (editingId === id) {
        setEditingId(null)
        setEditingTask('')
      }

    } catch (error) {

      console.error(
        'Error deleting task:',
        error
      )

      alert(
        error.message ||
        'Failed to delete task'
      )

    } finally {

      setDeletingId(null)

    }

  }


  // =========================
  // START EDIT
  // =========================

  function handleEditTask(task) {

    if (
      deletingId === task._id ||
      updatingId === task._id
    ) {
      return
    }

    setEditingId(task._id)

    setEditingTask(
      task.title || ''
    )

  }


  // =========================
  // SAVE EDIT
  // =========================

  async function handleSaveTask(task) {

    const cleanTitle =
      editingTask.trim()


    if (!cleanTitle) {

      alert(
        'Task title cannot be empty'
      )

      return

    }


    if (savingId === task._id) {
      return
    }


    try {

      setSavingId(task._id)


      const updatedTask =
        await updateTask(
          task._id,
          {
            title: cleanTitle
          }
        )


      setTasks((currentTasks) =>
        currentTasks.map(
          (currentTask) =>
            currentTask._id ===
            updatedTask._id
              ? updatedTask
              : currentTask
        )
      )


      setEditingId(null)

      setEditingTask('')

    } catch (error) {

      console.error(
        'Error saving task:',
        error
      )

      alert(
        error.message ||
        'Failed to save task'
      )

    } finally {

      setSavingId(null)

    }

  }


  // =========================
  // CANCEL EDIT
  // =========================

  function handleCancelEdit() {

    if (savingId) {
      return
    }

    setEditingId(null)

    setEditingTask('')

  }


  // =========================
  // FORMAT DATE
  // =========================

  function formatDate(date) {

    if (!date) {
      return ''
    }


    const parsedDate =
      new Date(date)


    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {
      return ''
    }


    return parsedDate.toLocaleDateString(
      'en-IN',
      {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }
    )

  }


  // =========================
  // EMPTY STATE
  // =========================

  if (tasks.length === 0) {

    return (

      <div className="empty-state">

        <div className="empty-icon">
          ✓
        </div>

        <h3>
          No tasks found
        </h3>

        <p>
          Try changing your search
          or filter, or add a new task.
        </p>

      </div>

    )

  }


  // =========================
  // TASK LIST
  // =========================

  return (

    <ul className="task-list">

      {tasks.map((item) => {

        const isEditing =
          editingId === item._id

        const isSaving =
          savingId === item._id

        const isDeleting =
          deletingId === item._id

        const isUpdating =
          updatingId === item._id


        return (

          <li
            key={item._id}
            className={
              item.completed
                ? 'task-item completed'
                : 'task-item'
            }
          >

            {/* =========================
                CHECKBOX
            ========================= */}

            <input
              type="checkbox"
              checked={
                item.completed || false
              }
              onChange={() =>
                handleTaskComplete(item)
              }
              disabled={
                isUpdating ||
                isDeleting ||
                isSaving
              }
            />


            {/* =========================
                EDIT MODE
            ========================= */}

            {isEditing ? (

              <div className="edit-task-area">

                <input
                  type="text"
                  value={editingTask}
                  onChange={(e) =>
                    setEditingTask(
                      e.target.value
                    )
                  }
                  onKeyDown={(e) => {

                    if (
                      e.key === 'Enter' &&
                      !isSaving
                    ) {

                      handleSaveTask(item)

                    }


                    if (
                      e.key === 'Escape' &&
                      !isSaving
                    ) {

                      handleCancelEdit()

                    }

                  }}
                  autoFocus
                  disabled={isSaving}
                  maxLength={150}
                />


                <button
                  onClick={() =>
                    handleSaveTask(item)
                  }
                  disabled={isSaving}
                >

                  {isSaving
                    ? 'Saving...'
                    : 'Save'
                  }

                </button>


                <button
                  onClick={
                    handleCancelEdit
                  }
                  disabled={isSaving}
                >

                  Cancel

                </button>

              </div>

            ) : (

              <>

                {/* =========================
                    TASK INFORMATION
                ========================= */}

                <div className="task-main-info">

                  <span
                    className="task-title"
                    title={item.title}
                  >
                    {item.title}
                  </span>


                  <div className="task-meta">

                    {/* PRIORITY */}

                    <small
                      className={`priority ${
                        item.priority
                          ? item.priority.toLowerCase()
                          : 'medium'
                      }`}
                    >
                      {item.priority ||
                        'Medium'}
                    </small>


                    {/* CATEGORY */}

                    <small className="category">
                      {item.category ||
                        'General'}
                    </small>


                    {/* DUE DATE */}

                    {item.dueDate && (

                      <small className="due-date">

                        Due{' '}

                        {formatDate(
                          item.dueDate
                        )}

                      </small>

                    )}


                    {/* COMPLETED DATE */}

                    {item.completed &&
                      item.completedAt && (

                      <small className="completed-date">

                        Completed{' '}

                        {formatDate(
                          item.completedAt
                        )}

                      </small>

                    )}

                  </div>

                </div>


                {/* =========================
                    ACTION BUTTONS
                ========================= */}

                <div className="task-actions">

                  <button
                    onClick={() =>
                      handleEditTask(item)
                    }
                    disabled={
                      isDeleting ||
                      isUpdating
                    }
                  >
                    Edit
                  </button>


                  <button
                    className="delete-button"
                    onClick={() =>
                      handleDeleteTask(
                        item._id
                      )
                    }
                    disabled={
                      isDeleting ||
                      isUpdating ||
                      isSaving
                    }
                  >

                    {isDeleting
                      ? 'Deleting...'
                      : 'Delete'
                    }

                  </button>

                </div>

              </>

            )}

          </li>

        )

      })}

    </ul>

  )

}

export default TaskList