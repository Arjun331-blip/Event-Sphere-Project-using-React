import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
    name: "Arjun",
    initialState: {
        items: JSON.parse(localStorage.getItem("eventsphere-favorites")) || [],
    },
    reducers: {
        toggleFavorites(state, action){
            const event = action.payload;
            const existingEvent = state.items.find((e) => (e.id || event._id) === (event.id || e._id));
            if(existingEvent){
                state.items = state.items.filter((e) => (e.id || event._id) !== (event.id || e._id));
            } else {
                state.items.push(event);
            }

            localStorage.setItem("eventsphere-favorites", JSON.stringify(state.items))
        },
        removeFavorites(state){},
        clearFavorites(state){
            state.items = [];
            localStorage.clear("eventsphere-favorites")
        },
    }
});

export let {toggleFavorites, removeFavorites, clearFavorites} = favoriteSlice.actions;  // update a state

export default favoriteSlice.reducer;  // connect with store