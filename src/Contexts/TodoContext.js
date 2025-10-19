import { createContext, useContext } from "react";

export  const TodoContext = createContext({
  todos: [
    {
      id: 1,
      todo: "message",
      completed: false,
    },
  ],
  updateTodo: (id, todo) => {},
  addTodo: (todo) => {},
  removeTodo: (id) => {},
  toggleComplete: (id) => {},
});

export const TodoProvider = TodoContext.Provider;

export const useTodo = () => {
  return useContext(TodoContext);
};
