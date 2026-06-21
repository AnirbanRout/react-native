
import { configureStore } from '@reduxjs/toolkit';
import AnimeSlice from './AnimeSLice';

import GenreSlice from './GenreSlice';

const Store = configureStore({
    reducer: {
        anime: AnimeSlice,
        genre: GenreSlice
    },
});

export default Store;