import { Add } from "@mui/icons-material";
import { Box, TextField, Typography } from "@mui/material";
import Todo from "./Todo";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useTodo } from "../TodoContext";

export default function Todolist() {
  const {todos, setTodos } = useTodo()
  const [input, setInput] = useState("");
  const [remainingTodos , setRemainingTodos] = useState(0);


  // Handle Todos
  function handleAddTodo() {
    if (input === "") {
      return toast.error("please add todo");
    }

    setTodos([
      ...todos,
      {
        id: Date.now(),
        todoName: input,
        completed: false,
        date: new Date().toLocaleString(),
      },
    ]);

    setInput("");
  }


    // Remaining Todos
    useEffect(()=> {
        setRemainingTodos(todos.filter((t) => t.completed === false))
    },[todos])
  return (
    <Box
      sx={{
        padding: "20px",
        width: "450px",
        minHeight: "250px",
      }}
    >
      {/* Input & Add Todo Button Box */}
      <Box display={"flex"} alignItems={"center"} gap={1}>
        <TextField
          label="add new todo"
          variant="filled"
          sx={{ flex: 1 }}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
        />
        <button
          onClick={handleAddTodo}
          style={{
            background: "#4f4f4f",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            outline: "none",
            border: "none",
            color: "#fff",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          <Add />
        </button>
      </Box>

      {todos.map((t) => {
        return <Todo key={t.id} todo={t} />;
      })}
      <Typography variant="body1" mt={2} color="#4f4f4f">
        Your remaining todos : {remainingTodos.length}
      </Typography>
    </Box>
  );
}
