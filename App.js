import React from "react";
import { View, Text } from "react-native";
import ToDoPage from "./pages/ToDoPage";
// import ToDoPage from "./project/ToDo/pages/ToDoPage";

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>App</Text>
      <ToDoPage />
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

export default App;
