import { createSlice } from "@reduxjs/toolkit";

const bookAdditionSlice = createSlice({
  name: "bookAddition",
  initialState: {
    books: [],
  },
  reducers: {
    addBook(state, action) {
      state.books.push(action.payload);
    },
  },
});

export const { addBook } = bookAdditionSlice.actions;

export default bookAdditionSlice.reducer;
