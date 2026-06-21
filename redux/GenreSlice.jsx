import { createSlice } from "@reduxjs/toolkit";

const genreList = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Horror",
  "Romance",
  "Sci-Fi",
];

const GenreSlice = createSlice({
  name: "genres",
  initialState: {
    allGenres: genreList,
  },
  reducers: {
    addGenres: (state, action) => {
      state.allGenres.push(action.payload);
    },
    deleteGenre: (state, action) => {
      state.allGenres = state.allGenres.filter((genre) => {
        return genre !== action.payload;
      });
    },
  },
});

export const { addGenres, deleteGenre } = GenreSlice.actions;
export default GenreSlice.reducer;
