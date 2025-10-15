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
import { Grid } from "@mui/material";

//  Modals
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContentText from "@mui/material/DialogContentText";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

// Icons
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/ModeEditOutlineOutlined";

// Hooks
import { useContext, useState } from "react";
import { TodosContext } from "../context/TodosContext";
import { AlertContext } from "../context/AlertContext";

export default function Todo({ todo }) {
  // Variables

  // Contexts
  const { useTodos, setTodos } = useContext(TodosContext);
  let { sideAlerts, setSideAlerts } = useContext(AlertContext);
  // States
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [showEditAlert, setShowEditAlert] = useState(false);
  const [editTodoInputs, setEditTodoInputs] = useState({
    title: "",
    details: "",
  });

  // Handles Functions
  const handleCheckClick = () => {
    const updateTodos = useTodos.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
        if (t.isCompleted) {
          setSideAlerts({ ...sideAlerts, check: true });
          setTimeout(() => {
            setSideAlerts({ ...sideAlerts, check: false });
          }, 4000);
        }
      }
      return t;
    });
    localStorage.todos = JSON.stringify(updateTodos);
    setTodos(updateTodos);
  };
  const handleDeleteTodo = () => {
    const updatedTodos = useTodos.filter((t) => {
      return t.id == todo.id ? false : true;
    });
    localStorage.todos = JSON.stringify(updatedTodos);
    setTodos(updatedTodos);
    setSideAlerts({ ...sideAlerts, delete: true });
    setTimeout(() => {
      setSideAlerts({ ...sideAlerts, delete: false });
    }, 4000);
  };
  const handleUpdateConfirm = () => {
    let updateTodo = useTodos.map((t) => {
      if (todo.id == t.id) {
        if (editTodoInputs.title !== "") {
          setShowEditAlert(false);
          return {
            ...t,
            title: editTodoInputs.title,
            details: editTodoInputs.details,
          };
        } else {
          return t;
        }
      } else {
        return t;
      }
    });
    localStorage.todos = JSON.stringify(updateTodo);
    setTodos(updateTodo);
    setSideAlerts({ ...sideAlerts, edit: true });
    setTimeout(() => {
      setSideAlerts({ ...sideAlerts, edit: false });
    }, 4000);
  };
  const handleDeleteClick = () => {
    setShowDeleteAlert(true);
  };
  const handleEditClick = () => {
    setShowEditAlert(true);
  };
  const handleClose = (setState) => {
    setState(false);
    setEditTodoInputs({ title: "", details: "" });
  };
  return (
    <>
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
      {/* Sumbitted Alert */}

      {/*==== Sumbitted Alert ====*/}
      <Card
        sx={{
          minWidth: 275,
          background: "#283593",
          color: "white",
          marginTop: "30px",
        }}
        className="todo-card"
      >
        <CardContent>
          {/* Header */}
          {/* Title & Body ToDo */}
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                variant="h5"
                sx={{
                  textAlign: "right",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography variant="h6" sx={{ textAlign: "right" }}>
                {todo.details}
              </Typography>
            </Grid>
            {/* ==== Title & Body ToDo ==== */}
            {/* Action Buttons */}
            <Grid
              size={4}
              display="flex"
              alignItems="center"
              justifyContent="space-around"
            >
              {/* CHECK ICON BUTTON */}
              <IconButton
                onClick={(event) => {
                  handleCheckClick(todo.id);
                }}
                className="icon-button"
                color="secondary"
                style={{
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  background: todo.isCompleted ? "#8bc34a" : "white",
                  border: "solid #8bc34a 3px",
                }}
                aria-label="check"
              >
                <CheckIcon />
              </IconButton>
              {/* EDIT ICON BUTTON */}
              <IconButton
                className="icon-button"
                color="primary"
                aria-label="edit"
                onClick={handleEditClick}
                style={{
                  color: "#1759aa",
                  background: "white",
                  border: "solid #1759aa 3px",
                }}
              >
                <EditIcon />
              </IconButton>
              {/* DELETE ICON BUTTON */}
              <IconButton
                className="icon-button"
                aria-label="delete"
                color="primary"
                onClick={handleDeleteClick}
                style={{
                  color: "#b23c17",
                  background: "white",
                  border: "solid #b23c17 3px",
                }}
              >
                <DeleteOutlineIcon />
              </IconButton>
            </Grid>
            {/* ==== Action Buttons ==== */}
          </Grid>
          {/* End Filter Button */}
        </CardContent>
      </Card>
    </>
  );
}
