import { useDispatch, useSelector } from "react-redux";
import { removeSeat } from "./slice"; 
export default function Cart() {
  const dispatch = useDispatch();
  const listCart = useSelector(
    (state) => state.bookingSeatReducer.listCart
  );

  const totalPrice = listCart.reduce(
  (total, item) => total + item.gia,
  0
);
  const handleRemove = (soGhe) => {
  dispatch(removeSeat(soGhe));
};
  return (
    <div className="bg-black/50 p-5 rounded-lg text-white">
      <h2 className="text-2xl font-bold mb-4 text-center">
        DANH SÁCH GHẾ
      </h2>

      <table className="w-full border border-gray-500">
        <thead>
          <tr className="border-b border-gray-500">
            <th className="py-2">Ghế</th>
            <th>Giá</th>
            <th>Hủy</th>
          </tr>
        </thead>

        <tbody>
          {listCart.map((item) => (
            <tr
              key={item.soGhe}
              className="text-center border-b border-gray-700"
            >
              <td>{item.soGhe}</td>

              <td>{item.gia.toLocaleString()} VNĐ</td>

              <td>
                <button
                  onClick={() => handleRemove(item.soGhe)}
                  className="text-red-500 hover:text-red-700"
                >
                  X
                </button>
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr className="font-bold">
            <td>Tổng</td>

            <td colSpan="2">
              {totalPrice.toLocaleString()} VNĐ
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
    
}
