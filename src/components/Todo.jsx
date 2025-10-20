import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Grid } from "@mui/material";

// Icons
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/ModeEditOutlineOutlined";

// Hooks
import { useContext } from "react";
import { TodosContext, useTodos } from "../context/TodosContext";
import { AlertContext } from "../context/AlertContext";

export default function Todo({ todo, handleDeleteClick, handleEditClick }) {
  // Contexts
  const { todos, todosDispatch } = useTodos();
  let { sideAlerts, setSideAlerts } = useContext(AlertContext);

  // Handles Functions
  const handleCheckClick = () => {
    todosDispatch({
      type: "checked",
      payload: {
        id: todo.id,
      },
    });
    setSideAlerts({ ...sideAlerts, check: true });
    setTimeout(() => {
      setSideAlerts({ ...sideAlerts, check: false });
    }, 2000);
  };
  return (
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
              onClick={handleCheckClick}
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
              onClick={() => {
                handleEditClick(todo);
              }}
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
              onClick={() => {
                handleDeleteClick(todo);
              }}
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
  );
}
