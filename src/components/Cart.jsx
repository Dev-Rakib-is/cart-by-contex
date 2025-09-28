const Cart = ({ increase, decrease, removeItem, cart }) => {
  if (cart.length === 0) {
    return <p>Cart is empty</p>;
  }
  // Grand Total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <section className="m-10 border p-6">
      <h2 className="text-center font-bold">Cart</h2>
      <div className="flex flex-wrap gap-2">
        {cart.map((item) => (
          <div key={item.id} className="border rounded border-black/40 p-4">
            <p className="font-bold">{item.name}</p>
            <p className="text-green-500 font-semibold">{item.price}</p>
            <p>{item.brand}</p>
            <span>{item.quantity}</span>
            <div className="flex gap-1 flex-wrap">
              <button
                onClick={() => increase(item.id)}
                className="border p-1 font-bold rounded"
              >
                +
              </button>
              <button
                onClick={() => decrease(item.id)}
                className="border p-1 font-bold rounded"
              >
                -
              </button>
              <button
                onClick={() => removeItem(item.id)}
                className="border p-1 font-bold rounded"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Grand Total  */}
      <div className="">Grand Total : ${total}</div>
    </section>
  );
};

export default Cart;
