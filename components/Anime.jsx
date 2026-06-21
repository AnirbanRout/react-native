import React from "react";
import { View, Text, FlatList } from "react-native";

import { Button } from "react-native";
import { useDispatch } from "react-redux";
import { addAnime, deleteAnime } from "../redux/AnimeSLice";

import { useState } from "react";
import { TextInput } from "react-native";

const Anime = ({ animeList, search, handleSearch, setStatus, newGenre }) => {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [genre, setGenre] = useState("");
  const [episodes, setEpisodes] = useState("");

  const handleAddAnime = () => {
    if (
      !name ||
      !genre ||
      !episodes ||
      name.trim() === "" ||
      genre.trim() === "" ||
      episodes.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const new_anime = {
      id: Date.now(),
      title: name,
      genre: genre,
      episodes: parseInt(episodes),
    };
    dispatch(addAnime(new_anime));
    setName("");
    setGenre("");
    setEpisodes("");
  };

  return (
    <View style={{ padding: 20, flex: 1 }}>
      <Text style={{ textAlign: "center", fontSize: 20, fontWeight: "bold" }}>
        Anime List:
      </Text>

      <TextInput
        placeholder="Search Anime"
        value={search}
        onChangeText={handleSearch}
        style={styles.input}
      />

      <Button title="Search" onPress={handleSearch} style={styles.button} />

      <Text style={{ textAlign: "center", fontSize: 18, marginVertical: 10 }}>
        Filter by Status:
      </Text>

      <Button
        title="All"
        onPress={() => setStatus("All")}
        style={styles.button}
      />
      <Button
        title="Ongoing"
        onPress={() => setStatus("Ongoing")}
        style={styles.button}
      />
      <Button
        title="Completed"
        onPress={() => setStatus("Completed")}
        style={styles.button}
      />

      <Text style={{ textAlign: "center", fontSize: 18, marginVertical: 10 }}>
        Filter by Genre:
      </Text>

      <Button
        title="All"
        onPress={() => newGenre("All")}
        style={styles.button}
      />

      <Button
        title="Adventure"
        onPress={() => newGenre("Adventure")}
        style={styles.button}
      />

      <Button
        title="Drama"
        onPress={() => newGenre("Drama")}
        style={styles.button}
      />

      <Button
        title="Reset"
        onPress={() => {
          setStatus("All");
          newGenre("All");
        }}
        style={styles.button}
      />

      <Text style={{ textAlign: "center", fontSize: 18, marginVertical: 10 }}>
        Add New Anime:
      </Text>

      <TextInput
        placeholder="Enter new anime name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter anime genre"
        value={genre}
        onChangeText={setGenre}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter number of episodes"
        value={episodes}
        onChangeText={setEpisodes}
        style={styles.input}
        keyboardType="numeric"
      />

      <Button
        title="Add Anime"
        onPress={handleAddAnime}
        style={styles.button}
      />

      <FlatList
        data={animeList}
        renderItem={({ item }) => {
          return (
            <View style={styles.card}>
              <Text>{item.title}</Text>
              <Text>{item.genre}</Text>
              <Text>{item.episodes} Episodes</Text>
              <Button
                title="Delete"
                onPress={() => dispatch(deleteAnime(item.id))}
                style={styles.button}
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
  card: {
    backgroundColor: "white",
    padding: 10,
    margin: 10,
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    margin: 10,
    borderRadius: 5,
  },
  button: {
    margin: 10,
  },
};

export default Anime;
