import { Button, TextInput } from "react-native-web";
import React from "react";
import { View, Text } from "react-native";
import { useSelector, useDispatch } from "react-redux";

import { useState, useMemo } from "react";
import { FlatList } from "react-native";

import { addTask, deleteTask } from "../redux/ToDoSlice";

const ToDoList = () => {
  const todoitems = useSelector((state) => {
    return state.toDo.toDoList;
  });
  const dispatch = useDispatch();

  const [task, setTask] = useState("");
  const [search, setSearch] = useState("");

  const handleAddTask = () => {
    const newTask = {
      id: Date.now(),
      text: task,
    };
    dispatch(addTask(newTask));
    setTask("");
  };

  const filteredTaks = useMemo(() => {
    return todoitems.filter((item) => {
      return item.text.toLowerCase().includes(search.toLowerCase());
    });
  }, [todoitems, search]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ToDoList:</Text>
      <TextInput
        placeholder="Enter task"
        value={task}
        onChangeText={setTask}
        style={styles.input}
      />
      <Button title="Add Task" onPress={handleAddTask} />

      <TextInput
        placeholder="Search tasks"
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />

      <Text style={styles.title}>Tasks:</Text>
      <FlatList
        data={filteredTaks}
        ListEmptyComponent={
          <Text style={styles.title}>No tasks available</Text>
        }
        renderItem={({ item }) => {
          return (
            <View style={styles.listItem}>
              <Text>{item.text}</Text>
              <Button
                title="Delete"
                onPress={() => dispatch(deleteTask(item.id))}
              />
            </View>
          );
        }}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

const styles = {
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
};

export default ToDoList;
