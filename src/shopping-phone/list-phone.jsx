import Phone from "./phone";

export default function ListPhone(props) {
  const renderListPhone = () => {
    const { listPhone, onDetailPhone, onAddToCart } = props;
    return listPhone.map((phone) => (
      <Phone
        key={phone.maSP}
        phone={phone}
        onDetailPhone={onDetailPhone}
        onAddToCart={onAddToCart}
      />
    ));
  };

  return <div className="grid grid-cols-3">{renderListPhone()}</div>;
}
