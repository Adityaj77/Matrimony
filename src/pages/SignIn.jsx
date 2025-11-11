import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SignIn = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password);
    if (success) {
      navigate("/"); // redirect to home
    }
  };

  return (
    <section className="flex min-h-[calc(100vh-6rem)] items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100 px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-orange-200 bg-white p-10 shadow-xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="mt-2 text-sm text-gray-500">Sign in to continue your journey.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-700">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-full border border-orange-200 px-4 py-3 text-sm focus:border-orange-400 focus:ring focus:ring-orange-200"
              placeholder="user@example.com"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-full border border-orange-200 px-4 py-3 text-sm focus:border-orange-400 focus:ring focus:ring-orange-200"
              placeholder="123456"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Sign In
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <NavLink to="/signup" className="font-medium text-orange-600 hover:text-orange-700">
            Create one now
          </NavLink>
        </p>
      </div>
    </section>
  );
};

export default SignIn;
