import { createSlice } from "@reduxjs/toolkit";

const animeData = [
  {
    id: 1,
    title: "Naruto",
    genre: "Action, Adventure, Fantasy",
    episodes: 220,
    status: "Completed",
  },
  {
    id: 2,
    title: "One Piece",
    genre: "Adventure, Fantasy, Action",
    episodes: 1000,
    status: "Ongoing",
  },
  {
    id: 3,
    title: "Attack on Titan",
    genre: "Action, Drama, Fantasy",
    episodes: 85,
    status: "Completed",
  },
  {
    id: 4,
    title: "My Hero Academia",
    genre: "Action, Comedy, Superhero",
    episodes: 88,
    status: "Ongoing",
  },
];

const AnimeSlice = createSlice({
  name: "anime",
  initialState: {
    allAnime: animeData,
  },
  reducers: {
    addAnime: (state, action) => {
      state.allAnime.push(action.payload);
    },
    deleteAnime: (state, action) => {
      state.allAnime = state.allAnime.filter((anime) => {
        return anime.id !== action.payload;
      });
    },
  },
});

export const { addAnime, deleteAnime } = AnimeSlice.actions;
export default AnimeSlice.reducer;
