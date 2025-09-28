const Productlist = ({ products,addToCart }) => {
  return (
    <div className="flex flex-wrap gap-2 my-3 justify-center ">
      {products.map((item) => (
        <div key={item.id} className="border border-black/40 p-3 rounded bg-gray-400 text-white">
          <p className="font-bold">{item.name}</p>
          <span>{item.price}</span>
          <p>{item.brand}</p>
          <button type="button" onClick={()=>addToCart(item)} className=" rounded p-2 font-semibold bg-black hover:bg-black/80 cursor-pointer
           text-white mt-2">Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Productlist;
 