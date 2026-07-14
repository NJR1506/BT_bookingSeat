import ListPhone from "./list-phone";
import Detail from "./detail";
import data from "./data.json";
import { useState } from "react";
import Cart from "./cart";

export default function ShoppingPhone() {
  console.log("ShoppingPhone Render");

  const [listPhone, setListPhone] = useState(data);
  const [selectedPhone, setSelectedPhone] = useState(data[0]);
  const [listCarts, setListCarts] = useState([]);

  /**
   * Hàm nhận dữ liệu từ componenent Phone
   */
  const handleDetailPhone = (phone) => {
    setSelectedPhone(phone);
  };

  const _finIndexPhone = (maSP) => {
    return listCarts.findIndex((phone) => phone.maSP === maSP);
  };

  /**
   * Hàm nhận dữ liệu từ componenent Phone
   */
  const handleAddToCart = (phone) => {
    const phoneToCart = {
      maSP: phone.maSP,
      tenSP: phone.tenSP,
      giaBan: phone.giaBan,
      hinhAnh: phone.hinhAnh,
      soLuong: 1,
    };
    /**
     * 1. clone listCarts thành 1 bản sao cloneListCarts
     * 2. them phoneToCart => cloneListCarts
     * 3. cập nhật setListCarts
     */
    let cloneListCarts = [...listCarts];
    const index = _finIndexPhone(phoneToCart.maSP);
    if (index !== -1) {
      // update
      cloneListCarts[index].soLuong += 1;
    } else {
      // add
      cloneListCarts.push(phoneToCart);
    }

    setListCarts(cloneListCarts);
  };

  /**
   * Hàm nhận dữ liệu từ componenent Cart
   * 0. Tìm index => gọi lại _finIndexPhone
   * 1. Clone listCart thành bản sao (cloneListCart)
   * 2. cloneListCart splice(index, 1)
   * 3. Cập nhật lại setListCart
   */
  const handleDeleteToCart = (maSP) => {
    const index = _finIndexPhone(maSP);
    if (index !== -1) {
      const cloneListCart = [...listCarts];
      cloneListCart.splice(index, 1);
      setListCarts(cloneListCart);
    }
  };

  const handleUpdateQty = (maSP, status) => {
    const index = _finIndexPhone(maSP);
    if (index !== -1) {
      const cloneCart = [...listCarts];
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
      setListCarts(cloneCart);
    }
  };

  return (
    <div>
      <h1>* ShoppingPhone</h1>
      <Cart
        onUpdateQty={handleUpdateQty}
        listCarts={listCarts}
        onDeleteToCart={handleDeleteToCart}
      />
      <ListPhone
        listPhone={listPhone}
        onDetailPhone={handleDetailPhone}
        onAddToCart={handleAddToCart}
      />
      <Detail selectedPhone={selectedPhone} />
    </div>
  );
}
