"use client";

import React from "react";
import Image from "next/image";
import health from "@/app/assets/Health.jpg"
import Link from "next/link";


const ForgotPassword: React.FC = () => {
  return (
    <div className="grid h-dvh grid-rows-[1fr_auto] overflow-hidden">
      {/* MAIN */}
      <main className="grid h-full grid-cols-1 md:grid-cols-2 overflow-hidden">
        <div className="flex h-full items-center justify-center px-4">
          <div className="w-full max-w-[400px] rounded-lg bg-white p-6">
            <h2 className="mb-2 text-center text-lg font-bold">Admin Panel</h2>
            <h3 className="mb-3 text-center text-lg font-semibold">
              Forget Password
            </h3>
            <p className="mb-6 text-center text-gray-500">
              Enter your registered Mail to get OTP
            </p>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email ID
                </label>
                <input
                  type="email"
                  required
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
              ><Link href="/otpform">Send OTP</Link>
               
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

     
      
    </div>
  );
};

export default ForgotPassword;
