import React from "react";
import { View, Text } from "react-native";

import ToDoList from "../components/ToDoList";

const ToDoPage = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ToDoPage</Text>
      <ToDoList />
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
};

export default ToDoPage;
