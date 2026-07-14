import ListSeat from "./list-seat";
import Cart from "./cart";

export default function BookingSeat() {
  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat text-white relative"
        style={{
          backgroundImage:"url(./public/images/bgmovie.jpg)",
        }}
      >
        <h1 className="text-4xl text-yellow-400 text-center font-bold py-5">
          ĐẶT VÉ XEM PHIM CYBERLEARN.VN
        </h1>
        <div className="container mx-auto max-w-7xl grid grid-cols-12 gap-6 px-6">
          <div className="col-span-8">
            <ListSeat />
          </div>

        <div className="col-span-4 flex justify-center">
          <div className="w-full max-w-md">
            <Cart />
          </div>
        </div>
      </div>
    </div>
  );
}
