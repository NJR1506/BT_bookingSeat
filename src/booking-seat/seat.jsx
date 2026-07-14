import { useDispatch, useSelector } from "react-redux";
import {onSelectSeat} from "./slice"


export default function Seat(props) {
  const dispatch = useDispatch();
  const listCart = useSelector(
  (state) => state.bookingSeatReducer.listCart
);
  const { seat } = props;

  const isSelected =
  listCart.findIndex(
    (item) => item.soGhe === seat.soGhe
  ) !== -1;

  const handleSelected = () => {
  dispatch(onSelectSeat(seat));
};

  const getSeatClass = () => {
  if (seat.daDat) {
    return "bg-red-500 cursor-not-allowed";
  }

  if (isSelected) {
    return "bg-green-500";
  }

  return "bg-gray-500 hover:bg-gray-400";
};

  return (
    <button
      disabled={seat.daDat}
      onClick={handleSelected}
      className={`
        ${getSeatClass()}
        w-10
        h-10
        m-1
        rounded-md
        text-white
        font-semibold
        border
        border-gray-300
        transition-all
        duration-200
      `}
    >
      {seat.soGhe}
  </button>
  );
}
