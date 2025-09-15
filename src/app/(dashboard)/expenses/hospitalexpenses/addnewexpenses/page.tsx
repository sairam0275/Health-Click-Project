// pages/add-expense.tsx
"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { FiBell } from "react-icons/fi";

const AddNewExpenses: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (!["image/jpeg", "image/png"].includes(selectedFile.type)) {
        alert("Only JPEG and PNG files are allowed.");
        return;
      }
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto mt-6 px-4">
      {/* header */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg">
            Add New Expenses
          </h2>
          <nav className="text-gray-400 text-sm mt-1">
            Expenses &gt;{" "}
            <span className="text-gray-600">Add New Expenses</span>
          </nav>
        </div>
        <div className="flex items-center space-x-4 text-gray-600 text-xs font-semibold">
          <button title="Notification" className="hover:text-gray-900">
            <FiBell size={18} />
          </button>
          <div className="text-right">
            <p className="font-semibold text-gray-900">Welcome, Admin</p>
            <p className="text-xs text-gray-500 mt-0.5">Wed, 03 May 2025</p>
          </div>
        </div>
      </header>

      {/* Container */}
      <div className="flex flex-col lg:flex-row shadow-md rounded-md overflow-hidden w-full">
        {/* Left Form Section */}
        <div className="flex-1 bg-white py-6 px-6 space-y-6">
          {/* Top Row */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <label
                htmlFor="vendorName"
                className="block text-[12px] text-[#9A9A9A] mb-1"
              >
                Vendor Name
              </label>
              <select
                id="vendorName"
                className="w-full border border-gray-300 rounded-sm text-[13px] py-2 px-3 focus:ring-1 focus:ring-blue-400"
                defaultValue="Ramesh Babu"
              >
                <option>Ramesh Babu</option>
                <option>John Doe</option>
                <option>Jane Smith</option>
              </select>
            </div>
            <div className="flex-1">
              <label
                htmlFor="expenseType"
                className="block text-[12px] text-[#9A9A9A] mb-1"
              >
                Expense Type
              </label>
              <select
                id="expenseType"
                className="w-full border border-gray-300 rounded-sm text-[13px] py-2 px-3 focus:ring-1 focus:ring-blue-400"
                defaultValue="Electrician"
              >
                <option>Electrician</option>
                <option>Plumber</option>
                <option>Cleaning</option>
              </select>
            </div>
          </div>

          {/* Middle Row */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <label
                htmlFor="date"
                className="block text-[12px] text-[#9A9A9A] mb-1"
              >
                Date
              </label>
              <input
                id="date"
                type="date"
                className="w-full border border-gray-300 rounded-sm text-[13px] py-2 px-3 focus:ring-1 focus:ring-blue-400"
                defaultValue="2025-05-03"
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="modeOfPayment"
                className="block text-[12px] text-[#9A9A9A] mb-1"
              >
                Mode of Payment
              </label>
              <select
                id="modeOfPayment"
                className="w-full border border-gray-300 rounded-sm text-[13px] py-2 px-3 focus:ring-1 focus:ring-blue-400"
                defaultValue="Online Payment"
              >
                <option>Online Payment</option>
                <option>Cash</option>
                <option>Card</option>
              </select>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <label
                htmlFor="note"
                className="block text-[12px] text-[#9A9A9A] mb-1"
              >
                Note
              </label>
              <input
                id="note"
                type="text"
                placeholder="Placeholder"
                className="w-full border border-gray-300 rounded-sm text-[13px] py-2 px-3 focus:ring-1 focus:ring-blue-400"
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="totalAmount"
                className="block text-[12px] text-[#9A9A9A] mb-1"
              >
                Total Amount
              </label>
              <input
                id="totalAmount"
                type="text"
                defaultValue="₹5000 /-"
                className="w-full border border-gray-300 rounded-sm text-[13px] py-2 px-3 focus:ring-1 focus:ring-blue-400"
              />
            </div>
          </div>
        </div>

        {/* Right Upload Section */}
        <div className="w-full lg:w-[340px] bg-[#F1F3FF] flex flex-col justify-center items-center p-6">
          <input
            type="file"
            accept="image/jpeg,image/png"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={handleButtonClick}
            className="bg-white border border-gray-300 rounded-md p-4 flex flex-col items-center justify-center hover:bg-blue-50"
          >
            <svg
              width="24"
              height="24"
              fill="#7175D7"
              xmlns="http://www.w3.org/2000/svg"
              className="mb-2"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-4H7v-2h4V7h2v4h4v2h-4v4z" />
            </svg>
            <span className="text-[13px] text-[#7175D7] font-medium">
              {file ? "Change File" : "Upload Bill"}
            </span>
          </button>

          {file && preview && (
            <div className="mt-2 text-center">
              <p className="text-[12px] text-gray-600 font-medium">
                {file.name}
              </p>
              <Image
                src={preview}
                alt="Preview"
                width={96}
                height={96}
                unoptimized
                className="mt-2 w-24 h-24 object-cover rounded border"
              />
            </div>
          )}

          <p className="mt-2 text-[10px] text-[#9A9A9A] text-center leading-tight">
            Upload a Logo image for your Organization. <br />
            File Format <span className="font-semibold">jpeg, png</span>{" "}
            Recommended Size <br />
            <span className="font-semibold">600×600 (1:1)</span>
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-4 pt-5">
        <button
          type="button"
          className="px-6 py-2 rounded bg-gray-100 text-gray-700 font-medium border border-gray-200 hover:bg-gray-200 w-full sm:w-auto"
        >
          Clear All
        </button>
        <button
          type="submit"
          className="px-8 py-2 rounded bg-blue-600 text-white font-medium hover:bg-blue-700 w-full sm:w-auto"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default AddNewExpenses;
