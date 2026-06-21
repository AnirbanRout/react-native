import { createSlice } from "@reduxjs/toolkit";

const ToDoSlice = createSlice({
  name: "toDo",
  initialState: {
    toDoList: [],
  },
  reducers: {
    addTask: (state, action) => {
      state.toDoList.push(action.payload);
    },
    deleteTask: (state, action) => {
      state.toDoList = state.toDoList.filter(
        (task) => task.id !== action.payload,
      );
    },
  },
});

export const { addTask, deleteTask } = ToDoSlice.actions;
export default ToDoSlice.reducer;
