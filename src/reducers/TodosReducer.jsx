import { v4 as id } from "uuid";

export default function reducer(currentTodos, action) {
  switch (action.type) {
    case "added": {
      const updatedTodos = [
        ...currentTodos,
        {
          title: action.payload.title,
          details: "",
          id: id(),
          isCompleted: false,
        },
      ];
      localStorage.todos = JSON.stringify(updatedTodos);
      return updatedTodos;
    }
    case "deleted": {
      const updatedTodos = currentTodos.filter((t) => {
        return t.id !== action.payload.id;
      });
      localStorage.todos = JSON.stringify(updatedTodos);
      return updatedTodos;
    }
    case "edited": {
      let updateTodo = currentTodos.map((t) => {
        if (action.payload.id === t.id) {
          return {
            ...t,
            title: action.payload.title,
            details: action.payload.details,
          };
        } else {
          return t;
        }
      });
      localStorage.todos = JSON.stringify(updateTodo);
      return updateTodo;
    }
    case "checked": {
      const updateTodos = currentTodos.map((t) => {
        if (t.id === action.payload.id) {
          const updatedTodo = {
            ...t,
            isCompleted: !t.isCompleted,
          };
          return updatedTodo;
        } else {
          return t;
        }
      });
      localStorage.todos = JSON.stringify(updateTodos);
      return updateTodos;
    }
    case "get": {
      const storageTodos = JSON.parse(localStorage.getItem("todos"));
      return storageTodos;
    }
    default: {
      throw Error("Unkown Action", action);
    }
  }
}
