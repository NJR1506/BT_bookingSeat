import data from "./data.json";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  listPhone: data,
  selectedPhone: data[0],
  listCarts: [],
};

const _finIndexPhone = (listCarts, maSP) => {
  return listCarts.findIndex((phone) => phone.maSP === maSP);
};

const shoppingPhoneSlice = createSlice({
  name: "shoppingPhoneSlice",
  initialState,
  reducers: {
    onDetail: (state, action) => {
      // lấy payload từ action
      const { payload } = action;
      // cập nhật lại state
      state.selectedPhone = payload;
    },

    onAddToCarts: (state, action) => {
      // lấy payload từ action
      const { payload } = action;

      const phoneToCart = {
        maSP: payload.maSP,
        tenSP: payload.tenSP,
        giaBan: payload.giaBan,
        hinhAnh: payload.hinhAnh,
        soLuong: 1,
      };

      let cloneListCarts = [...state.listCarts];
      const index = _finIndexPhone(cloneListCarts, phoneToCart.maSP);

      if (index !== -1) {
        // update
        cloneListCarts[index].soLuong += 1;
      } else {
        // add
        cloneListCarts.push(phoneToCart);
      }
      state.listCarts = cloneListCarts;
    },

    onDeleteToCarts: (state, action) => {
      const { payload } = action;
      const index = _finIndexPhone(state.listCarts, payload);
      if (index !== -1) {
        const cloneListCart = [...state.listCarts];
        cloneListCart.splice(index, 1);
        state.listCarts = cloneListCart;
      }
    },

    onUpdateQty: (state, action) => {
      const { payload } = action;
      const { maSP, status } = payload;
      const index = _finIndexPhone(state.listCarts, maSP);
      if (index !== -1) {
        const cloneCart = [...state.listCarts];
        if (status) {
          // tang sl
          cloneCart[index].soLuong += 1;
        } else {
          if (cloneCart[index].soLuong > 1) {
            // giam sl
            cloneCart[index].soLuong -= 1;
          } else {
            // remove
            cloneCart.splice(index, 1);
          }
        }
        state.listCarts = cloneCart;
      }
    },
  },
});

export const { onDetail, onAddToCarts, onDeleteToCarts, onUpdateQty } =
  shoppingPhoneSlice.actions;

export default shoppingPhoneSlice.reducer;
