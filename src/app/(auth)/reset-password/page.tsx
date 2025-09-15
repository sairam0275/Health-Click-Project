"use client";

import React from "react";
import Image from "next/image";
import health from "@/app/assets/Health.jpg";

const ResetPassword: React.FC = () => {
  return (
    <div className="grid h-dvh grid-rows-[1fr_auto] overflow-hidden">
      {/* MAIN */}
      <main className="grid h-full grid-cols-1 md:grid-cols-2 overflow-hidden">
        {/* Left: Form Section */}
        <div className="flex h-full items-center justify-center px-4">
          <div className="w-full max-w-[400px] rounded-lg bg-white p-6">
            <h2 className="mb-2 text-center text-lg font-bold">Admin Panel</h2>
            <h3 className="mb-3 text-center text-lg font-semibold">
              Reset Password
            </h3>
            <p className="mb-6 text-center text-gray-500">
              Enter your new password below
            </p>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter new password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Re-enter New Password
                </label>
                <input
                  type="password"
                  required
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Re-enter new password"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
              >
                Reset Password
              </button>
            </form>
          </div>
        </div>

        {/* Right: Image Section */}
        <div className="relative hidden md:block w-full h-dvh">
          <Image
            priority
            src={health}
            alt="Health Click Banner"
            fill
            className="object-cover"
          />
        </div>
      </main>

      {/* FOOTER */}
    </div>
  );
};

export default ResetPassword;
