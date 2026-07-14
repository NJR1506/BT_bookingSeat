import data from "./data.json";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  listSeat: data,
  listCart: [],
};

const bookingSeatSlice = createSlice({
  name: "bookingSeatSlice",
  initialState,
  reducers: {
    onSelectSeat: (state, action) => {
      const seat = action.payload;
      const listCartClone = [...state.listCart]
      const index = listCartClone.findIndex(
        (item) => item.soGhe === seat.soGhe
      );
      if(index !== -1){
        // remove seat
        listCartClone.splice(index, 1);

      }else{
        // add seat
        listCartClone.push(seat)
      }
      state.listCart = listCartClone
    },
    removeSeat: (state, action) => {
      state.listCart =
      state.listCart.filter(
        item => item.soGhe !== action.payload
      );
    }
  },
});
export const { onSelectSeat, removeSeat } = bookingSeatSlice.actions;
export default bookingSeatSlice.reducer;
