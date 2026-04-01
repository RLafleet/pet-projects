import { useState } from "react"

type TaskData = {
  id: string
  completed: boolean
  taskText: string
  taskName: string
} 

const initialTasksData: TaskData[] = []
const initialTask: TaskData = {
  id: "",
  completed: false,
  taskText: "",
  taskName: ""
}

const taskMapStyle = {
  display: 'flex', 
  justifyContent: 'space-between',
}

type TaskErrors = Partial<Record<keyof TaskData, string>>

function App() {
  const [tasks, setTasksData] = useState<TaskData[]>(initialTasksData)
  const [currentTask, setCurrentTask] = useState<TaskData>(initialTask)
  const [errors, setErrors] = useState<TaskErrors>({})

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target
    
    setCurrentTask((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const validateTask = (): TaskErrors => {
    const newErrors: TaskErrors = {}

    if (!currentTask.taskName.trim()) {
      newErrors.taskName = "Set task name"
    }
    if (!currentTask.taskText.trim()) {
      newErrors.taskText = "Set task text"
    }

    return newErrors
  }

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    const validationErrors = validateTask()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    const updatedTask = {
      ...currentTask,
      id: crypto.randomUUID(), 
    }

    setTasksData(prevItems => [updatedTask, ...prevItems])
    setCurrentTask(initialTask)
    setErrors({})
  }

  const handleCheckboxChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const {
      name, 
      checked, 
      id
    } = event.target


    setTasksData(prevItems => 
      prevItems.map(task => 
        task.id === id
        ? {
          ...task,
          [name]: checked
        }
        : task
      ) 
    )
  }

  const handleDeleteTask = (id: string) => {
    setTasksData(prevItems => prevItems.filter(item => item.id !== id))
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Task Name
          </label>
          <input
            name="taskName"
            type="text"
            onChange={handleInputChange}
            value={currentTask.taskName}
          />
          {errors.taskName && <p>{errors.taskName}</p>}
        </div>
        <div>
          <label>
            Text of task
          </label>
          <input
            name="taskText"
            type="text"
            onChange={handleInputChange}
            value={currentTask.taskText}
          />
          {errors.taskText && <p>{errors.taskText}</p>}
        </div>
        <button type="submit">Submit</button>
      </form>
      <div>
        <h2>Мои задачи</h2>
        {tasks.length > 0 && tasks.map((task: TaskData) => (
          <li key={task.id}>
          <h3>{task.taskName}</h3>
          <div style={taskMapStyle}>
            {task.taskText} 
            
            <input
              type="checkbox"
              id={task.id}
              name="completed"
              checked={task.completed}
              onChange={handleCheckboxChange} 
            />

            <button
              onClick={() => handleDeleteTask(task.id)}
              type="button"
            >
              Удалить задачу
            </button>
          </div>
          </li>
        ))}
      </div>
    </>
  )

}

export default App