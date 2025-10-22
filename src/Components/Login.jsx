import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill all fields!");
      return;
    }
    // Call parent function or API
    handleLogin({ email, password })
      .then((res) => {
        console.log("Login successful", res);
        setError("");
      })
      .catch((err) => setError(err.message || "Login failed"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f1c24] to-[#1f3b45] p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-gray-700 rounded-2xl shadow-lg p-8 text-white">
        <h1 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
          Login
        </h1>

        {error && (
          <p className="bg-red-500 text-white text-center py-2 rounded mb-4">
            {error}
          </p>
        )}

        <form onSubmit={submitHandler} className="space-y-5">
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-3 rounded-md bg-gray-100/80 text-gray-800 outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-gray-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="p-3 rounded-md bg-gray-100/80 text-gray-800 outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-cyan-500 hover:bg-cyan-600 rounded-md font-bold text-white transition-all duration-300"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-gray-300">
          Don't have an account?{" "}
          <a href="/signup" className="text-cyan-400 font-semibold hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
