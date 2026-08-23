const API_URL = 'https://task-manager-backend-5f0c.onrender.com/api/tasks'
function getToken() {
  return localStorage.getItem('task-manager-token')
}

async function handleResponse(response) {
  let data = {}

  try {
    data = await response.json()
  } catch {
    data = {}
  }

  if (!response.ok) {
    if (
      response.status === 401 ||
      response.status === 403
    ) {
      throw new Error(
        data.message ||
        'Invalid or expired token'
      )
    }

    throw new Error(
      data.message ||
      'Something went wrong'
    )
  }

  return data
}

export async function getTasks() {
  const token = getToken()

  if (!token) {
    throw new Error(
      'Authentication required'
    )
  }

  const response = await fetch(
    API_URL,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  return handleResponse(response)
}

export async function createTask(task) {
  const token = getToken()

  if (!token) {
    throw new Error(
      'Authentication required'
    )
  }

  const response = await fetch(
    API_URL,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(task)
    }
  )

  return handleResponse(response)
}

export async function updateTask(
  taskId,
  updates
) {
  const token = getToken()

  if (!token) {
    throw new Error(
      'Authentication required'
    )
  }

  const response = await fetch(
    `${API_URL}/${taskId}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(updates)
    }
  )

  return handleResponse(response)
}

export async function deleteTask(taskId) {
  const token = getToken()

  if (!token) {
    throw new Error(
      'Authentication required'
    )
  }

  const response = await fetch(
    `${API_URL}/${taskId}`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  )

  return handleResponse(response)
}