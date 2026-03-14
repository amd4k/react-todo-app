import {useState} from "react"
function App()
{
  const [tasks, setTasks] = useState([])

  const [title, setTitle] = useState("")

  const [description, setDescription] = useState("")

  const [editIndex, setEditIndex] = useState(null)

  const addTask = () => {

    if (editIndex !== null) {
      const updated = [...tasks]
      updated[editIndex] = {title, description}
      setTasks(updated)
      setEditIndex(null)
    }

    else {
      const newTask = {title, description}
      setTasks([...tasks, newTask])
    }
    setTitle("")
    setDescription("")
  }

  const editTask = (i) => {
    setTitle(tasks[i].title)
    setDescription(tasks[i].description)
    setEditIndex(i)
  }

  const deleteTask = (i) => {
    const updated = tasks.filter((_, index) => index !== i)
    setTasks(updated)
  }

  return (
    <div>
      <h1>My Todo App</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={addTask}> Add Task </button>

      {tasks.map((task, i) => (
        <div key={i}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <button onClick={() => editTask(i)}> Edit Task </button>
          <button onClick={() => deleteTask(i)}> Delete Task </button>

        </div>
      ))}

     


    </div>
  )
}

export default App