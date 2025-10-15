// Packeges
import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import { TextField } from "@mui/material";
import { v4 as id } from "uuid";

// Hooks
import { TodosContext } from "../context/TodosContext";
import { AlertContext } from "../context/AlertContext";
import { useState, useContext, useEffect } from "react";
// Components
import Todo from "./Todo";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

export default function ToDoList() {
  // Contexts
  const { useTodos, setTodos } = useContext(TodosContext);
  let { sideAlerts, setSideAlerts } = useContext(AlertContext);

  // States
  const [useInputValue, setInputValue] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");

  // Handles
  const handleChange = (event) => {
    setDisplayedTodosType(event.target.value);
  };
  const handleClickAdd = () => {
    if (useInputValue) {
      const updatedTodos = [
        ...useTodos,
        { title: useInputValue, details: "", id: id(), isCompleted: false },
      ];
      setTodos(updatedTodos);
      setSideAlerts({ ...sideAlerts, add: true });
      setTimeout(() => {
        setSideAlerts({ ...sideAlerts, add: false });
      }, 4000);
      localStorage.todos = JSON.stringify(updatedTodos);
      setInputValue("");
    }
  };
  // filter arrays
  const completedTodos = useTodos.filter((t) => {
    return t.isCompleted;
  });
  const notCompletedTodos = useTodos.filter((t) => {
    return !t.isCompleted;
  });

  let todosToBeRendered = useTodos;
  if (displayedTodosType === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType === "non-completed") {
    todosToBeRendered = notCompletedTodos;
  } else {
    todosToBeRendered = useTodos;
  }
  // Components
  const todoJsx = todosToBeRendered.map((todo) => {
    return <Todo key={todo.id} todo={todo} />;
  });
  // Style
  let styleAlert = {
    position: "absolute",
    bottom: "10px",
    direction: "rtl",
    transition: "all 0.2s",
  };

  // DataBase
  const storageTodos = JSON.parse(localStorage.getItem("todos"));
  useEffect(() => {
    setTodos(storageTodos);
  }, []);

  return (
    <Container maxWidth="sm">
      {/* check Side Alert */}
      <Alert
        variant="filled"
        severity="success"
        sx={{
          ...styleAlert,
          left: sideAlerts.add ? "10px" : "-270px",
        }}
      >
        تم اضافة مهمة
      </Alert>
      {/* check Side Alert */}
      {/* check Side Alert */}
      <Alert
        variant="filled"
        severity="success"
        sx={{ ...styleAlert, left: sideAlerts.check ? "10px" : "-260px" }}
      >
        لقد انجزت المهمة
      </Alert>
      {/* check Side Alert */}
      {/* Edit Side Alert */}
      <Alert
        variant="filled"
        severity="info"
        sx={{ ...styleAlert, left: sideAlerts.edit ? "10px" : "-250px" }}
      >
        لقد عدلت على المهمة
      </Alert>
      {/* Edit Side Alert */}
      {/* Delete Side Alert */}
      <Alert
        variant="filled"
        severity="error"
        sx={{ ...styleAlert, left: sideAlerts.delete ? "10px" : "-200px" }}
      >
        لقد ازلت لمهمة
      </Alert>
      {/* Delete Side Alert */}
      <Card
        sx={{
          minWidth: 275,
          maxHeight: "80vh",
          overflow: "scroll",
        }}
      >
        <CardContent>
          {/* Header */}
          <Typography variant="h2" color="black" style={{ fontWeight: "600" }}>
            مهامي
          </Typography>
          <Divider />
          {/* ===== Header ===== */}
          {/* Start Filter Button */}
          <ToggleButtonGroup
            style={{ direction: "ltr", marginTop: "30px" }}
            color="primary"
            value={displayedTodosType}
            exclusive
            onChange={handleChange}
            aria-label="Platform"
          >
            <ToggleButton value="non-completed">غير المنجز</ToggleButton>
            <ToggleButton value="completed">المنجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          {/*==== End Filter Button ====*/}
          {/* All ToDos */}

          {/* ==== All Todos ==== */}
          {todoJsx}
          {/* INPUT + ADD BTN */}
          <Grid container sx={{ marginTop: "20px" }} spacing={2}>
            <Grid
              size={8}
              display="flex"
              alignItems="center"
              justifyContent="space-around"
            >
              <TextField
                id="outlined-basic"
                label="اضافة عنوان"
                variant="outlined"
                fullWidth
                value={useInputValue}
                onChange={(event) => {
                  setInputValue(event.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleClickAdd();
                  }
                }}
              />
            </Grid>
            <Grid
              size={4}
              display="flex"
              alignItems="center"
              justifyContent="space-around"
            >
              <Button
                variant="contained"
                onClick={handleClickAdd}
                fullWidth
                sx={{ height: "100%" }}
                disabled={useInputValue ? false : true}
              >
                اضافة
              </Button>
            </Grid>
          </Grid>
          {/* ==== INPUT + ADD BTN ==== */}
        </CardContent>
      </Card>
    </Container>
  );
}
