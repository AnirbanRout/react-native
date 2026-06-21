import { configureStore } from "@reduxjs/toolkit";
import toDoReducer from "./ToDoSlice";

const ToDoStore = configureStore({
  reducer: {
    toDo: toDoReducer,
  },
});

export default ToDoStore;
