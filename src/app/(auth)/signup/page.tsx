"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import health from "@/app/assets/Health.jpg";

const LoginPage: React.FC = () => {
  return (
    <div className="flex h-screen">
      {/* Left side: Form */}
      <div className="flex w-full items-center justify-center bg-white md:w-1/2">
        <div className="w-full max-w-md p-6">
          <h2 className="mb-2 text-center text-2xl font-bold">Admin Panel</h2>
          <h3 className="mb-3 text-center text-3xl font-semibold">Sign In</h3>
          <p className="mb-5 text-center text-gray-500">
            Sign in to stay connected.
          </p>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                User Name
              </label>
              <input
                type="text"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 text-blue-600" />
                <span>Remember me?</span>
              </label>
              <Link href="/forgot-password" className="text-blue-600 hover:underline">
                Forgot Password
              </Link>
            </div>

            <div className="flex items-center justify-center rounded-md border p-2">
              <span className="text-gray-400">[ reCAPTCHA ]</span>
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>

      {/* Right side: Banner */}
      <div className="relative hidden md:block md:w-1/2">
        <Image
          priority
          src={health}
          alt="Health Click Banner"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default LoginPage;
