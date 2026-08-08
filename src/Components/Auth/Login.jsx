import React, { useState } from "react";

const Login = ({handleLogin}) => {

 

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const SubmitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);

    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1f4f46] via-[#2F6F5E] to-[#4F8A7B] px-4">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-lg rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] p-10">
        <div className="text-center mb-10">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#2F6F5E] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            EM
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mt-5">
            Employee Management
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome ! Please sign in.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            SubmitHandler(e);
          }}
          className="space-y-6"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition-all duration-300 focus:border-[#2F6F5E] focus:ring-4 focus:ring-[#2F6F5E]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition-all duration-300 focus:border-[#2F6F5E] focus:ring-4 focus:ring-[#2F6F5E]/20"
            />
          </div>

          <button className="w-full rounded-xl bg-[#2F6F5E] py-3 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#285C50] hover:shadow-xl active:scale-95">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;