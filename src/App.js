import "./App.css";
import ToDoList from "./components/ToDoList";
import { TodosContext } from "./context/TodosContext";
import { useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material";
import { AlertContext } from "./context/AlertContext";

function App() {
  const [useTodos, setTodos] = useState([]);
  const [sideAlerts, setSideAlerts] = useState({
    check: false,
    edit: false,
    delete: false,
    add: false,
  });
  const theme = createTheme({
    palette: {
      primary: {
        main: "#1b5e20",
      },
    },
  });
  return (
    <ThemeProvider theme={theme}>
      <AlertContext.Provider value={{ sideAlerts, setSideAlerts }}>
        <TodosContext.Provider value={{ useTodos, setTodos }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "100vh",
              background: "#191b1f",
              textAlign: "center",
              direction: "rtl",
              position: "relative",
            }}
          >
            <ToDoList />
          </div>
        </TodosContext.Provider>
      </AlertContext.Provider>
    </ThemeProvider>
  );
}

export default App;
