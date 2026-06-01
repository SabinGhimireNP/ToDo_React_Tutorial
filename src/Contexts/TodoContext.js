import { createContext, useContext } from "react";

export  const TodoContext = createContext({
  todos: [
    {
      id: 1,
      text: "message",
      completed: false,
    },
  ],
  updateTodo: (id, text) => {},
  addTodo: (todo) => {},
  removeTodo: (id) => {},
  toggleComplete: (id) => {},
});

export const TodoProvider = TodoContext.Provider;

export const useTodo = () => {
  return useContext(TodoContext);
};
