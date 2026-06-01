import { useState, useEffect } from 'react'
import { TodoContext, TodoProvider, useTodo } from "./Contexts/TodoContext"
import { TodoForm, TodoItem } from "./Components"
import axios from 'axios'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (todo)=>{
 setTodos((prev)=> [...prev, {id:Date.now(),...todo}])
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
      const res = await axios.get("http://localhost:3001/api/v1/post/content");
      const TodoData =res?.data?.data;
      console.log("Data", TodoData)
      
      setTodos(TodoData)

      } catch (error) {
        throw ("Error during todo fetching", error)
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
