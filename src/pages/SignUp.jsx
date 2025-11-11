import React from "react";
import { NavLink } from "react-router-dom";

const SignUp = () => {
  return (
    <section className="flex min-h-[calc(100vh-6rem)] items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100 px-4 py-16">
      <div className="w-full max-w-2xl rounded-3xl border border-orange-200 bg-white p-10 shadow-xl">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Create Your Profile</h1>
          <p className="mt-2 text-sm text-gray-500">Join our community and start searching for your perfect match.</p>
        </header>

        <form className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="firstName" className="text-sm font-medium text-gray-700">
              First name
            </label>
            <input
              id="firstName"
              className="w-full rounded-full border border-orange-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring focus:ring-orange-200"
              placeholder="Aarav"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="lastName" className="text-sm font-medium text-gray-700">
              Last name
            </label>
            <input
              id="lastName"
              className="w-full rounded-full border border-orange-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring focus:ring-orange-200"
              placeholder="Sharma"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              id="email"
              type="email"
              className="w-full rounded-full border border-orange-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring focus:ring-orange-200"
              placeholder="name@example.com"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium text-gray-700">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              className="w-full rounded-full border border-orange-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring focus:ring-orange-200"
              placeholder="+91 98765 43210"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="w-full rounded-full border border-orange-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring focus:ring-orange-200"
              placeholder="Create a strong password"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              type="password"
              className="w-full rounded-full border border-orange-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring focus:ring-orange-200"
              placeholder="Repeat your password"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label htmlFor="community" className="text-sm font-medium text-gray-700">
              Community
            </label>
            <select
              id="community"
              className="w-full rounded-full border border-orange-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring focus:ring-orange-200"
              defaultValue=""
            >
              <option value="" disabled>
                Select your community
              </option>
              <option value="hindu">Hindu</option>
              <option value="christian">Christian</option>
              <option value="muslim">Muslim</option>
              <option value="sikh">Sikh</option>
              <option value="jain">Jain</option>
              <option value="buddhist">Buddhist</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full rounded-full bg-orange-500 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Create Account
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm text-gray-600">
          Already registered?{" "}
          <NavLink to="/signin" className="font-medium text-orange-600 hover:text-orange-700">
            Sign in
          </NavLink>
        </p>
      </div>
    </section>
  );
};

export default SignUp;

