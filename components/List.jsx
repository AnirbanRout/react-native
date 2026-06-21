import { View, Text } from "react-native";
import React from "react";
import { Button, FlatList, TextInput } from "react-native-web";

import { useState } from "react";
import { useDispatch } from "react-redux";

import { addGenres, deleteGenre } from "../redux/GenreSlice";

const List = ({ genreList, searchGenre, setSearchGenre }) => {
  const [genreName, setGenreName] = useState("");

  const dispatch = useDispatch();

  return (
    <View>
      <Text>List of Genres</Text>

      <TextInput
        placeholder="Search genres..."
        value={searchGenre}
        onChangeText={setSearchGenre}
        style={styles.input}
      />

      <TextInput
        placeholder="add genre..."
        value={genreName}
        onChangeText={setGenreName}
        style={styles.input}
      />
      <Button
        title="add genre"
        onPress={() => {
          dispatch(addGenres(genreName));
          setGenreName("");
        }}
      />

      <FlatList
        data={genreList}
        renderItem={({ item, index }) => {
          return (
            <View>
              <Text>{item}</Text>
              <Button
                title="Delete"
                onPress={() => dispatch(deleteGenre(item))}
              />
            </View>
          );
        }}
        keyExtractor={(item, index) => index.toString()}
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
};

export default List;
