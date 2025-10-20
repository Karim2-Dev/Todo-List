import "./App.css";
import ToDoList from "./components/ToDoList";
import { useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material";
import { AlertContext } from "./context/AlertContext";
import { TodosProvider } from "./context/TodosContext";

function App() {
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
      <TodosProvider>
        <AlertContext.Provider value={{ sideAlerts, setSideAlerts }}>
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
        </AlertContext.Provider>
      </TodosProvider>
    </ThemeProvider>
  );
}

export default App;
