import { configureStore } from "@reduxjs/toolkit";
import favoriteReducer from "./slice/favoriteSlice"


export let store = configureStore({
    reducer: {
        favorites : favoriteReducer,
    }
});