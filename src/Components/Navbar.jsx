import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Home, ShoppingCart, Package, LogIn, UserPlus } from "lucide-react";
import { products } from "../data";

export const navLinks = [
  { name: "Home", path: "/", icon: Home },
  { name: "Cart", path: "/cart", icon: ShoppingCart },
  { name: "Login", path: "/login", icon: LogIn },
  { name: "SignUp", path: "/signup", icon: UserPlus },
];

const Navbar = ({ setData }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleSubmit = () => {
    const filtered = products.filter((p) =>
      p.category.toLowerCase().includes(search.toLowerCase())
    );
    console.log("Matched Products:", filtered);
    if (filtered.length === 0) console.log("❌ No products found in this category");
    setData(filtered);
    setSearch("");
  };

  return (
    <nav className="bg-gradient-to-r from-[#0f1c24] to-[#1f3b45] text-white shadow-lg transition-all duration-500 ease-in-out">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <p className="text-cyan-400 text-3xl font-extrabold tracking-wide hover:scale-105 transition-transform duration-300">
          MyCart
        </p>

        {/* Search bar (desktop) */}
        <div className="hidden md:flex items-center gap-2 transition-all">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search by Category (e.g. Shirts)"
            className="bg-gray-100/90 text-gray-700 rounded-md px-3 py-2 w-64 outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
          />
          <button
            onClick={handleSubmit}
            className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-md text-white font-semibold transition-all duration-300"
          >
            Search
          </button>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-lg font-semibold">
          {navLinks.map(({ name, path, icon: Icon }, index) => (
            <Link key={index} to={path}>
              <li className="flex items-center gap-2 hover:text-cyan-400 transition-colors duration-300 cursor-pointer relative group">
                <Icon size={20} />
                {name}
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </li>
            </Link>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none text-cyan-400 transition-transform duration-300 hover:scale-110"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-[#142830] border-t border-gray-700 overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center py-4 space-y-3 text-lg font-medium">
          {navLinks.map(({ name, path }, index) => (
            <Link
              key={index}
              to={path}
              onClick={() => setMenuOpen(false)}
            >
              <li className="hover:text-cyan-400 transition-all duration-300 cursor-pointer">
                {name}
              </li>
            </Link>
          ))}

          {/* Search inside mobile */}
          <div className="w-full px-5 mt-3 transition-all duration-300">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search by Category"
              className="bg-gray-100 text-gray-700 rounded-md px-3 py-2 w-full outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
            />
            <button
              onClick={handleSubmit}
              className="w-full mt-2 bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-md text-white font-semibold transition-all duration-300"
            >
              Search
            </button>
          </div>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
