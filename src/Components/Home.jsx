import React, { useEffect } from "react";
import { products } from "../data";

const Home = ({ data, cart, setCart }) => {
  const addToSubmit = (id, name, image, description, price, category) => {
    setCart((prev) => {
      // Check if product already exists in cart
      const exists = prev.find((item) => item.id === id);
      if (exists) {
        // Increase quantity if already in cart
        return prev.map((item) =>
          item.id === id ? { ...item, qty: (item.qty || 1) + 1 } : item
        );
      }
      // Add new product with qty 1
      return [...prev, { id, name, image, description, price, category, qty: 1 }];
    });
  };

  useEffect(() => {
    console.log("Cart updated:", cart);
  }, [cart]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f1c24] to-[#1f3b45] p-6 md:p-10">
      <h1 className="text-center text-4xl font-extrabold text-cyan-400 mb-8 tracking-wide drop-shadow-md">
        🛍️ Featured Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
        {data.map((p, index) => (
          <div
            key={index}
            className="w-80 md:w-110 bg-white/10 backdrop-blur-md text-white border border-gray-700 shadow-lg hover:shadow-cyan-500/20 rounded-2xl transition-all duration-500 hover:scale-[1.03] ml-5 mt-10"
          >
            {/* Product Image */}
            <figure className="overflow-hidden rounded-t-2xl">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-60 object-contain transition-transform duration-500 hover:scale-110"
              />
            </figure>

            {/* Card Content */}
            <div className="p-7 space-y-3">
              <h2 className="text-2xl font-bold text-cyan-300">{p.name}</h2>
              <p className="text-gray-300 text-sm">{p.description}</p>

              <div className="flex justify-between items-center mt-5">
                <button
                  onClick={() =>
                    addToSubmit(p.id, p.name, p.image, p.description, p.price, p.category)
                  }
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-md transition-all duration-300"
                >
                  Add to Cart
                </button>
                <button className="px-4 py-2 bg-gray-800 border border-cyan-400 text-cyan-300 rounded-md font-semibold transition-all duration-300 hover:bg-cyan-600 hover:text-white">
                  ₹{p.price}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
