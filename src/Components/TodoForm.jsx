import React from 'react'
import { useState } from 'react';
import { TodoContext, TodoProvider, useTodo } from '../Contexts/TodoContext';


function TodoForm() {
const [text, setTodo] = useState("")    
const {addTodo} = useTodo()

const add= async (e)=>{ 
    e.preventDefault()
    if(!text) return

    try {
        await addTodo({ text , completed:false})
        setTodo("")
    } catch (error) {
        console.error("Unable to add todo", error)
    }
}

    return (
        <form  className="flex" onSubmit={add}>
            <input
                type="text"
                placeholder="Write Todo..."
                className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
                value={text}
                onChange={(e)=> setTodo(e.target.value)}
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
                Add
            </button>
        </form>
    );
}

export default TodoForm;

