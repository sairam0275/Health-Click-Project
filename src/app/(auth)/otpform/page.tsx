"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import health from "@/app/assets/Health.jpg";
import Link from "next/link";

const OtpVerificationPage: React.FC = () => {
  const length = 4;
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(""));
  const inputRefs = useRef<HTMLInputElement[]>([]);

  useEffect(() => {
    if (inputRefs.current[0]) inputRefs.current[0].focus();
  }, []);

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < length - 1 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleClick = (index: number) => {
    const input = inputRefs.current[index];
    if (input) input.setSelectionRange(input.value.length, input.value.length);
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0 &&
      inputRefs.current[index - 1]
    ) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = () => {
    const combinedOtp = otp.join("");
    if (combinedOtp.length === length && !otp.includes("")) {
      console.log("Submitted OTP:", combinedOtp);
      // Call API here
    } else {
      alert("Please enter full OTP");
    }
  };

  return (
    <div className="grid h-dvh grid-rows-[1fr_auto] overflow-hidden">
      {/* Main content */}
      <main className="grid h-full grid-cols-1 md:grid-cols-2 overflow-hidden">
        <div className="flex h-full items-center justify-center px-4">
          <div className="w-full max-w-md bg-white rounded-2xl p-8">
            {/* Title */}
            <h2 className="text-2xl font-bold text-center text-gray-800">
              OTP Verification
            </h2>
            <p className="text-sm text-gray-500 text-center mt-1">
              OTP sent to your Registered mail ID
            </p>

            {/* OTP Inputs */}
            <div className="flex justify-center gap-3 mt-6">
              {otp.map((value, index) => (
                <input
                  key={index}
                  ref={(input) => {
                    if (input) inputRefs.current[index] = input;
                  }}
                  type="text"
                  value={value}
                  maxLength={1}
                  onChange={(e) => handleChange(index, e)}
                  onClick={() => handleClick(index)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-12 text-center border border-gray-400 rounded-md focus:outline-none focus:border-blue-500 text-lg"
                />
              ))}
            </div>

            {/* Continue Button */}
            <button
              onClick={handleSubmit}
              className="w-full mt-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
                <Link href="/reset-password"> Continue</Link>
             
            </button>

            {/* Resend OTP */}
            <p className="mt-4 text-center text-sm">
              Didn&apos;t receive OTP?{" "}
              <button className="text-blue-600 hover:underline">Resend OTP</button>
            </p>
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

export default OtpVerificationPage;
