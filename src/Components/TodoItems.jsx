import { useState} from 'react'
import { useTodo } from '../Contexts/TodoContext';
import axios from 'axios';

function TodoItem({ todo }) {
    const {updateTodo, removeTodo, toggleComplete}= useTodo()
    const [isTodoEditable, setIsTodoEditable] = useState(false)
    const [todoMsg, setTodoMsg] = useState(todo.text ?? todo.todo ?? "")

     const editTodo = async () => {
         try {
            await UpdateText(todoMsg)
            updateTodo(todo.id, { ...todo, text: todoMsg, todo: todoMsg })
            setIsTodoEditable(false)
         } catch (error) {
                console.error("Error when Updating Text in DB", error)
         }
     }

     const deleteTodo = async (id) => {
         try {
            await deleteTask(id)
            removeTodo(id)
         } catch (error) {
                console.error("Error when deleting Task in DB", error)
         }
     }
            
    async function UpdateCompleted() {
        try {
            await axios.patch(`http://localhost:3001/api/v1/post/content/${todo.id}`, { completed: !todo.completed })
        } catch (error) {
            console.error("Error during db update: C", error)
        }
    }

    async function deleteTask(id) {
        try {
            await axios.delete(`http://localhost:3001/api/v1/post/content/${id}`)
        } catch (error) {
            console.error("Error during db update: C", error)
        }
    }

    async function UpdateText(text) {
        try {
            await axios.patch(`http://localhost:3001/api/v1/post/content/${todo.id}`, { text })
        } catch (error) {
            console.error("Error during db update: Text", error)
            throw error
        }
    }

    const toggleCompleted = async () => {
        toggleComplete(todo.id)
        await UpdateCompleted()
    }

    return (
        <div
            className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
                todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
            }`}
        >           
            <input
                type="checkbox"
                className="cursor-pointer"
                checked={todo.completed}
                onChange={toggleCompleted }
            />
            <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg ${
                    isTodoEditable ? "border-black/10 px-2 bg-gray-100" : "border-transparent"
                } ${todo.completed ? "line-through" : ""}`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
                readOnly={!isTodoEditable}
            />
            {/* Edit, Save Button */}
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
                onClick={() => {
                    if (todo.completed) return;

                    if (isTodoEditable) {
                        editTodo();
                    } else setIsTodoEditable((prev) => !prev);
                }}
                disabled={todo.completed}
            >
                {isTodoEditable ? "📁" : "✏️"}
            </button>
            {/* Delete Todo Button */}
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
                onClick={() => deleteTodo(todo.id)}
            >
                ❌
            </button>
        </div>
    );
}

export default TodoItem;
