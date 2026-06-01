import { useState, useEffect } from 'react'
import { TodoContext, TodoProvider, useTodo } from "./Contexts/TodoContext"
import { TodoForm, TodoItem } from "./Components"
import axios from 'axios'

function App() {
  
  async function AddTodo(task) {
    console.log("Adding Todo: ", task)
    try {
      const base = import.meta.env.VITE_API_URL ?? "http://localhost:3001"
      const payload = {
        text: task.text ?? task.todo ?? "",
        completed: !!task.completed,
      }

      const res = await axios.post(`${base}/api/v1/post/content`, payload)
      const created = res?.data?.data ?? res?.data ?? {}
      const normalized = {
        id: created?._id ?? created?.id ?? Date.now(),
        text: created?.text ?? payload.text,
        completed: !!(created?.completed ?? payload.completed),
      }

      setTodos((prev) => [...prev, normalized])
      return normalized
  
    } catch (error) {
      console.error("Error during adding the todo", error)
      throw error
    }
  }

  const [todos, setTodos] = useState([])

  const addTodo = async (todo) => {
    return AddTodo(todo)
  }
  const updateTodo = (id,todo)=>{
 setTodos((prev)=> prev.map((prevTodo)=> prevTodo.id === id ? todo : prevTodo))
  }

  const removeTodo = (id)=> {
setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

 const toggleComplete = (id) => {
    setTodos((prev) => 
    prev.map((prevTodo) => 
      prevTodo.id === id ? { ...prevTodo, 
        completed: !prevTodo.completed } : prevTodo))
  }


  const getdata = async () => {
       try {
      const base = import.meta.env.VITE_API_URL ?? "http://localhost:3001"
      const res = await axios.get(`${base}/api/v1/post/content`)
      const TodoData = res?.data?.data ?? res?.data ?? []
      const mapped = Array.isArray(TodoData)
        ? TodoData.map((todo) => ({
            id: todo?._id ?? todo?.id ?? Date.now(),
            text: todo?.text ?? todo?.todo ?? "",
            completed: !!todo?.completed,
          }))
        : []
      
      setTodos(mapped)

      } catch (error) {
        console.error("Error during todo fetching", error)
      }
   }


  useEffect(()=>{
    getdata();
  },[])

  return (
<TodoProvider value={{todos, addTodo, updateTodo, removeTodo, toggleComplete}} >
   <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                     <TodoForm /> 
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                      { todos.map((todo)=> 
                        <div key={todo.id} className='w-full'>
                           <TodoItem todo={todo}/>
                        </div>
                      )}
                    </div>
                </div>
            </div>
</TodoProvider>
  )
}

export default App
