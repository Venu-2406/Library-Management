import { configureStore } from "@reduxjs/toolkit";
import bookAdditionReducer from "./addBookSlice.js";

const store = configureStore({
  reducer: {
    addBook: bookAdditionReducer,
  },
});

export default store;
