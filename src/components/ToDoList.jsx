// Packeges
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import { TextField } from "@mui/material";
//  Modals
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContentText from "@mui/material/DialogContentText";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
// Hooks
import { useState, useContext, useEffect, useMemo } from "react";

// Contexts
import { TodosContext, useTodos } from "../context/TodosContext";
import { AlertContext } from "../context/AlertContext";

// Import Reducers

// Components
import Todo from "./Todo";
import Alert from "@mui/material/Alert";

export default function ToDoList() {
  // Contexts
  let { sideAlerts, setSideAlerts } = useContext(AlertContext);
  const data = useContext(TodosContext);
  console.log("The Context Data Is", data);
  // Reducers
  const { todos, todosDispatch } = useTodos();

  // States
  const [useInputValue, setInputValue] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [editTodoInputs, setEditTodoInputs] = useState({
    title: "",
    details: "",
  });
  const [showEditAlert, setShowEditAlert] = useState(false);
  const [dialogTodo, setDialogTodo] = useState(null);

  // Handles
  const handleChange = (event) => {
    setDisplayedTodosType(event.target.value);
  };
  const handleClickAdd = () => {
    if (useInputValue) {
      todosDispatch({ type: "added", payload: { title: useInputValue } });
      setSideAlerts({ ...sideAlerts, add: true });
      setTimeout(() => {
        setSideAlerts({ ...sideAlerts, add: false });
      }, 2000);
      setInputValue("");
    }
  };
  const handleClose = (setState) => {
    setState(false);
    setEditTodoInputs({ title: "", details: "" });
  };
  const handleDeleteClick = (todo) => {
    setDialogTodo(todo);
    setShowDeleteAlert(true);
  };
  const handleEditClick = (todo) => {
    setDialogTodo(todo);
    setShowEditAlert(true);
  };
  const handleUpdateConfirm = () => {
    todosDispatch({
      type: "edited",
      payload: {
        id: dialogTodo.id,
        title: editTodoInputs.title,
        details: editTodoInputs.details,
      },
    });
    setSideAlerts({ ...sideAlerts, edit: true });
    setTimeout(() => {
      setSideAlerts({ ...sideAlerts, edit: false });
    }, 2000);
    handleClose(setShowEditAlert);
  };
  const handleDeleteTodo = () => {
    todosDispatch({ type: "deleted", payload: { id: dialogTodo.id } });
    setSideAlerts({ ...sideAlerts, delete: true });
    setTimeout(() => {
      setSideAlerts({ ...sideAlerts, delete: false });
    }, 2000);
    handleClose(setShowDeleteAlert);
  };

  // filter arrays

  const completedTodos = useMemo(() => {
    return todos.filter((t) => {
      return t.isCompleted;
    });
  }, [todos]);

  const notCompletedTodos = useMemo(() => {
    return todos.filter((t) => {
      return !t.isCompleted;
    });
  }, [todos]);

  let todosToBeRendered = todos;
  if (displayedTodosType === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType === "non-completed") {
    todosToBeRendered = notCompletedTodos;
  } else {
    todosToBeRendered = todos;
  }
  // Components
  const todoJsx = todosToBeRendered.map((todo) => {
    return (
      <Todo
        key={todo.id}
        todo={todo}
        handleDeleteClick={handleDeleteClick}
        handleEditClick={handleEditClick}
      />
    );
  });
  // Styles
  let styleAlert = {
    position: "absolute",
    bottom: "10px",
    direction: "rtl",
    transition: "all 0.2s",
  };

  // Data
  useEffect(() => {
    todosDispatch({ type: "get" });
  }, []);

  return (
    <>
      {/* Edit Modal */}
      <Dialog
        disableRestoreFocus
        open={showEditAlert}
        onClose={() => {
          handleClose(setShowEditAlert);
        }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        sx={{ direction: "rtl" }}
      >
        <DialogTitle>تعديل المهمة</DialogTitle>
        <DialogContent>
          {/* <DialogContentText>
                  To subscribe to this website, please enter your email address here.
                  We will send updates occasionally.
                </DialogContentText> */}
          <form
            id="subscription-form"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <TextField
              InputLabelProps={{
                style: { right: 0, left: "auto", direction: "rtl" },
              }}
              autoFocus
              required
              margin="dense"
              id="name"
              label="عنوان المهمة"
              type="text"
              fullWidth
              variant="standard"
              value={editTodoInputs.title}
              onChange={(event) => {
                setEditTodoInputs({
                  ...editTodoInputs,
                  title: event.target.value,
                });
              }}
            />
            <TextField
              InputLabelProps={{
                style: { right: 0, left: "auto", direction: "rtl" },
              }}
              autoFocus
              required
              margin="dense"
              id="name"
              label="محتوى المهمة"
              type="text"
              fullWidth
              variant="standard"
              value={editTodoInputs.details}
              onChange={(event) => {
                setEditTodoInputs({
                  ...editTodoInputs,
                  details: event.target.value,
                });
              }}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              handleClose(setShowEditAlert);
            }}
          >
            الغاء
          </Button>
          <Button
            type="submit"
            form="subscription-form"
            onClick={handleUpdateConfirm}
            disabled={editTodoInputs.title ? false : true}
          >
            تعديل
          </Button>
        </DialogActions>
      </Dialog>
      {/*==== Edit Modal ====*/}
      {/* Dlete Modal */}
      <Dialog
        disableRestoreFocus
        open={showDeleteAlert}
        onClose={() => {
          handleClose(setShowDeleteAlert);
        }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        sx={{ direction: "rtl" }}
      >
        <DialogTitle id="alert-dialog-title" sx={{ color: "#b23c17" }}>
          {"هل أنت متأكد من رغبتك في حذف المهام؟"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            {"لا يمكنك التراجع عن الحذف بعد اتمامه"}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              handleClose(setShowDeleteAlert);
            }}
          >
            اغلاق
          </Button>
          <Button
            autoFocus
            onClick={handleDeleteTodo}
            sx={{ color: "#b23c17" }}
          >
            حذف المهمة
          </Button>
        </DialogActions>
      </Dialog>
      {/*==== Dlete Modal ====*/}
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
            <Typography
              variant="h2"
              color="black"
              style={{ fontWeight: "600" }}
            >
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
    </>
  );
}
