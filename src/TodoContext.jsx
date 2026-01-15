import { useContext, createContext, useState, useEffect } from "react";

const todoContext = createContext();

export default function TodoProvider({ children }) {
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || []
  );

  

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  return (
    <todoContext.Provider
      value={{
        todos,
        setTodos,
      }}
    >
      {children}
    </todoContext.Provider>
  );
}

export const useTodo = () => useContext(todoContext);
