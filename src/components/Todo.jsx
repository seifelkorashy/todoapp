import { Delete, Edit } from "@mui/icons-material";
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import { useTodo } from "../TodoContext";
import { useState } from "react";
import { toast } from "react-toastify";

const label = { slotProps: { input: { "aria-label": "Checkbox demo" } } };
export default function Todo({ todo }) {
  const { todos, setTodos } = useTodo();
  const [open, setOpen] = useState(false);
  const [editInput, setEditInput] = useState(todo.todoName);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  //  Delete Todo
  function handleDeleteTodo(tId) {
    const filterTodos = todos.filter((t) => tId !== t.id);
    setTodos(filterTodos);
  }

  // Checked Todo
  function handleCheckedTodo(tId, e) {
    const updatedTodos = todos.map((t) =>
      t.id === tId ? { ...t, completed: e.target.checked } : t
    );

    setTodos(updatedTodos);
  }

  // Edit Todo
  function handleEditTodo(tId) {
    if (editInput === "") {
      return toast.error("please edit todo");
    }

    const editTodo = todos.map((t) =>
      tId === t.id
        ? { ...t, todoName: editInput, date: new Date().toLocaleString() }
        : t
    );

    setTodos(editTodo);
    handleClose();
  }
  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexDirection: "row",
          border: "1px solid #9f9f9f",
          marginTop: "20px",
          borderRadius: "10px",
          padding: "7px",

          transition: "all 0.3s ease",
          opacity: isDeleting ? 0 : 1,
          transform: isDeleting ? "translateX(50px)" : "translateX(0)",
        }}
      >
        <Box display={"flex"} alignItems={"center"}>
          <Checkbox
            {...label}
            checked={todo.completed}
            onChange={(e) => handleCheckedTodo(todo.id, e)}
          />
          {/* Task & Date Box */}
          <Box display={"flex"} flexDirection={"column"}>
            <Typography
              variant="body1"
              sx={{ textDecoration: todo.completed ? "line-through" : "none" }}
            >
              {todo.todoName}
            </Typography>
            <Typography variant="body2" color="#9f9f9f">
              {todo.date}
            </Typography>
          </Box>
        </Box>

        {/* Delete & Edit Btns */}
        <Box display={"flex"} gap={2}>
          <button
            onClick={handleClickOpen}
            style={{
              background: "blue",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              outline: "none",
              border: "none",
              color: "#fff",
              cursor: "pointer",
              padding: "2px",
            }}
          >
            <Edit />
          </button>
          <button
            onClick={() => {
              setIsDeleting(true);

              setTimeout(() => {
                handleDeleteTodo(todo.id);
              }, 300);
            }}
            style={{
              background: "red",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              outline: "none",
              border: "none",
              color: "#fff",
              cursor: "pointer",
              padding: "2px",
            }}
          >
            <Delete />
          </button>
        </Box>
      </div>

      {/* Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>edit Your todo</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus={true}
            required
            margin="dense"
            label="edit todo"
            type="text"
            fullWidth
            variant="standard"
            value={editInput}
            onChange={(e) => {
              setEditInput(e.target.value);
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button
            type="submit"
            variant="contained"
            onClick={() => {
              handleEditTodo(todo.id);
            }}
          >
            edit
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
