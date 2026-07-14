import Seat from "./seat";
import { useSelector } from "react-redux";

export default function ListSeat() {
  const listSeat = useSelector(
    (state) => state.bookingSeatReducer.listSeat
  );

 const renderRowFirst = (list) => {
    return (
        <div className="flex justify-center items-center mb-3">
            <div className="w-10"></div>

            {list.map((seat) => {
                return (
                    <div
                        key={seat.soGhe}
                        className="w-12 text-center text-yellow-400 font-bold"
                    >
                        {seat.soGhe}
                    </div>
                );
            })}
        </div>
    );
};
 const renderRowAToJ = (row) => {
    return (
        <div
            key={row.hang}
            className="flex justify-center items-center mb-4"
        >
            <div className="w-8 text-center text-yellow-400 font-bold">
                {row.hang}
            </div>

            {row.danhSachGhe.map((seat) => {
                return (
                    <Seat
                        key={seat.soGhe}
                        seat={seat}
                    />
                );
            })}
        </div>
    );
};

  const renderListSeat = () => {
    return listSeat.map((row) => {
      if (row.hang === "") {
        // dãy số thứ tự
        return (
          <div key="number-row">
            {renderRowFirst(row.danhSachGhe)}
          </div>
        )
      } else {
          // dãy A - J
          return(
          <div key={row.hang}>
            { renderRowAToJ(row)}
          </div>
        )  
      }
    });
  };

 return (
    <div>

        {/* Chú thích */}
        <div className="flex justify-center items-center gap-12 mb-8">

            <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gray-500 rounded"></div>
                <span>Ghế chưa đặt</span>
            </div>

            <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-500 rounded"></div>
                <span>Ghế đang chọn</span>
            </div>

            <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-red-500 rounded"></div>
                <span>Ghế đã đặt</span>
            </div>

        </div>

        {/* Màn hình */}
       <div className="flex justify-center mb-6">
          <div className="w-[80%] h-4 bg-orange-300 rounded shadow-xl"></div>
        </div>

        <p className="text-center text-2xl mb-10">
            MÀN HÌNH
        </p>
        {/* Danh sách ghế */}
        {renderListSeat()}

    </div>
);
}