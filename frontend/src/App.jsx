
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')
const [title, setTitle] = useState('')
const [description, setDescription] = useState('')
const [priority, setPriority] = useState('Medium')
const [dueDate, setDueDate] = useState('')
const [searchTerm, setSearchTerm] = useState('')
const [statusFilter, setStatusFilter] = useState('All')
const [priorityFilter, setPriorityFilter] = useState('All')
const [editingTaskId, setEditingTaskId] = useState(null)

useEffect(() => {
  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/tasks')

      if (!response.ok) {
        throw new Error('Failed to fetch tasks')
      }

      const data = await response.json()
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  fetchTasks()
}, [])
const handleAddTask = async (e) => {
  e.preventDefault()

  if (!title.trim()) {
  setError('Task title is required')
  return
  }

  if (title.trim().length > 100) {
  setError('Task title cannot exceed 100 characters')
  return
  }
  if (description.length > 500) {
  setError('Description cannot exceed 500 characters')
  return
}

  try {
    const response = await fetch('http://localhost:5000/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title,
        description,
        priority,
        dueDate: dueDate || null
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to create task')
    }

    setTasks([data, ...tasks])
    setTitle('')
    setDescription('')
    setPriority('Medium')
    setDueDate('')
    setError('')
  } catch (err) {
    setError(err.message)
  }
}
const handleDeleteTask = async (id) => {
  try {
    const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error('Failed to delete task')
    }

    setTasks(prevTasks => prevTasks.filter(task => task._id !== id))
  } catch (err) {
    setError(err.message)
  }
}
const handleEditTask = (task) => {
  setEditingTaskId(task._id)
  setTitle(task.title)
  setDescription(task.description || '')
  setPriority(task.priority)
  setDueDate(task.dueDate ? task.dueDate.split('T')[0] : '')
}
const handleUpdateTask = async (e) => {
  e.preventDefault()
  if (!title.trim()) {
  setError('Task title is required')
  return
}

if (title.trim().length > 100) {
  setError('Task title cannot exceed 100 characters')
  return
}

if (description.length > 500) {
  setError('Description cannot exceed 500 characters')
  return
}

  try {
    const response = await fetch(
      `http://localhost:5000/api/tasks/${editingTaskId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          description,
          priority,
          dueDate: dueDate || null
        }),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update task')
    }

    setTasks(prevTasks =>
      prevTasks.map(task =>
        task._id === editingTaskId ? data : task
      )
    )

    setEditingTaskId(null)
    setTitle('')
    setDescription('')
    setPriority('Medium')
    setDueDate('')
    setError('')
  } catch (err) {
    setError(err.message)
  }
}
const handleStatusChange = async (id, newStatus) => {
  try {
    const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status: newStatus }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update status')
    }

    setTasks(prevTasks =>
      prevTasks.map(task => task._id === id ? data : task)
    )
  } catch (err) {
    setError(err.message)
  }
}
const filteredTasks = tasks.filter(task => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase())

  const matchesStatus =
    statusFilter === 'All' || task.status === statusFilter

  const matchesPriority =
    priorityFilter === 'All' || task.priority === priorityFilter

  return matchesSearch && matchesStatus && matchesPriority
})
  return (
    <div className="app">
      <header className="header">
        <h1>TaskFlow</h1>
        <p>Smart Task Manager</p>
      </header>

      <main className="dashboard">
        <h2>My Tasks</h2>
        <p>Manage your work, stay organized, and get things done.</p>

        <div className="stats">
  <div className="stat-card">
    <h3>Total Tasks</h3>
    <p>{tasks.length}</p>
  </div>

  <div className="stat-card">
    <h3>Pending</h3>
    <p>{tasks.filter(task => task.status === 'Pending').length}</p>
  </div>

  <div className="stat-card">
    <h3>Completed</h3>
    <p>{tasks.filter(task => task.status === 'Completed').length}</p>
  </div>
</div>

        <section className="task-section">
          <section className="task-section">
  <h2>Add New Task</h2>

  <form onSubmit={editingTaskId ? handleUpdateTask : handleAddTask}>
    <input
      type="text"
      placeholder="Enter task title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      maxLength={100}
    />

    <textarea
      placeholder="Enter task description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      maxLength={500}
    />
    <p>{description.length}/500 characters</p>

    <select
      value={priority}
      onChange={(e) => setPriority(e.target.value)}
    >
      <option value="Low">Low Priority</option>
      <option value="Medium">Medium Priority</option>
      <option value="High">High Priority</option>
    </select>
    <input
  type="date"
  value={dueDate}
  onChange={(e) => setDueDate(e.target.value)}
/>

    <button type="submit">
  {editingTaskId ? 'Update Task' : 'Add Task'}
</button>

{editingTaskId && (
  <button
    type="button"
    onClick={() => {
      setEditingTaskId(null)
      setTitle('')
      setDescription('')
      setPriority('Medium')
      setDueDate('')
      setError('')
    }}
  >
    Cancel
  </button>
)}
  </form>
</section>
  <h2>All Tasks</h2>

<input
  type="text"
  placeholder="Search tasks by title..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

{/* Status Filter */}
<select
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
>
  <option value="All">All Statuses</option>
  <option value="Pending">Pending</option>
  <option value="In Progress">In Progress</option>
  <option value="Completed">Completed</option>
</select>

{/* Priority Filter */}
<select
  value={priorityFilter}
  onChange={(e) => setPriorityFilter(e.target.value)}
>
  <option value="All">All Priorities</option>
  <option value="Low">Low Priority</option>
  <option value="Medium">Medium Priority</option>
  <option value="High">High Priority</option>
</select>

  {loading && <p>Loading tasks...</p>}

  {error && <p>{error}</p>}

  {!loading && !error && tasks.length === 0 && (
    <p>No tasks yet. Add your first task soon!</p>
  )}

  {!loading && !error && filteredTasks.map(task => (
    <div className="stat-card" key={task._id}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>
  Status: <span className={`status-${task.status.toLowerCase().replace(' ', '-')}`}>
    {task.status}
  </span>
</p>

<select
  value={task.status}
  onChange={(e) => handleStatusChange(task._id, e.target.value)}
>
  <option value="Pending">Pending</option>
  <option value="In Progress">In Progress</option>
  <option value="Completed">Completed</option>
</select>
      <p>
  Priority: <span className={`priority-${task.priority.toLowerCase()}`}>
    {task.priority}
  </span>
</p>
      <p>
  Due Date: {task.dueDate
    ? new Date(task.dueDate).toLocaleDateString()
    : 'No due date'}
</p>
      <button onClick={() => handleEditTask(task)}>
  Edit
</button>
      <button onClick={() => handleDeleteTask(task._id)}>
  Delete
</button>

    </div>
  ))}
</section>
      </main>
    </div>
  )
}

export default App
