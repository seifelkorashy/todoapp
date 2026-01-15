import { Box } from "@mui/material";
import Todolist from "./components/Todolist";
import { ToastContainer } from "react-toastify";
import TodoProvider from "./TodoContext";

function App() {
  return (
    <TodoProvider>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"center"}
        height={"100vh"}
      >
        <Todolist />
        <ToastContainer />
      </Box>
    </TodoProvider>
  );
}

export default App;
