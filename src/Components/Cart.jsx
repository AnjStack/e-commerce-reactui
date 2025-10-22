import React from "react";

const Cart = ({ cart, setCart }) => {
  // Increase quantity
  const increaseQty = (id) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: (item.qty || 1) + 1 } : item
      )
    );
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setCart(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newQty = (item.qty || 1) - 1;
          return { ...item, qty: newQty > 0 ? newQty : 1 };
        }
        return item;
      })
    );
  };

  // Remove item from cart
  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Total price
  const totalPrice = cart.reduce((acc, item) => acc + item.price * (item.qty || 1), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f1c24] to-[#1f3b45] p-6 md:p-10">
      <h1 className="text-4xl text-cyan-400 font-extrabold mb-8 text-center drop-shadow-md">
        🛒 Your Cart
      </h1>

      {cart.length === 0 ? (
        <h2 className="text-xl text-gray-300 text-center mt-10">
          Your cart is empty!
        </h2>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white/10 backdrop-blur-md border border-gray-700 rounded-2xl shadow-lg p-5 text-white hover:shadow-cyan-500/30 transition-all duration-500"
            >
              <figure className="overflow-hidden rounded-xl mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-60 object-contain transition-transform duration-500 hover:scale-105"
                />
              </figure>

              <h2 className="text-2xl font-bold text-cyan-300">{item.name}</h2>
              <p className="text-gray-300">{item.category}</p>
              <p className="text-gray-300 mt-1">Price: ₹{item.price}</p>

              <div className="flex items-center gap-3 mt-4">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="px-3 py-1 bg-gray-800 border border-cyan-400 rounded-md hover:bg-cyan-600 hover:text-white transition-all duration-300"
                >
                  -
                </button>
                <span className="text-white font-semibold">{item.qty || 1}</span>
                <button
                  onClick={() => increaseQty(item.id)}
                  className="px-3 py-1 bg-gray-800 border border-cyan-400 rounded-md hover:bg-cyan-600 hover:text-white transition-all duration-300"
                >
                  +
                </button>
              </div>

              <div className="flex justify-between items-center mt-4">
                <button
                  onClick={() => removeItem(item.id)}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md font-semibold transition-all duration-300"
                >
                  Remove
                </button>
                <span className="text-cyan-400 font-bold text-lg">
                  ₹{(item.price * (item.qty || 1)).toFixed(0)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {cart.length > 0 && (
        <div className="mt-10 flex justify-end items-center gap-6">
          <h2 className="text-2xl font-bold text-white">Total:</h2>
          <span className="text-3xl font-extrabold text-green-400">
            ₹{totalPrice}
          </span>
        </div>
      )}
    </div>
  );
};

export default Cart;
