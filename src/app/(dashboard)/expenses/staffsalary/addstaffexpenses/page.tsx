"use client";
import React from "react";
import { FiBell } from "react-icons/fi";

const AddNewExpenses: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto mt-4 px-4">
      {/* header */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg sm:text-xl">
            Add New Expenses
          </h2>
          <nav className="text-gray-400 text-sm mt-1">
            Expenses &gt; <span className="text-gray-600">Add New Expenses</span>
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

      {/* Form Container */}
      <div className="flex flex-col md:flex-row shadow-md rounded-md overflow-hidden bg-white">
        {/* Left Form Section */}
        <div className="flex-1 py-6 px-6 space-y-6">
          {/* Top Row: Department & Employee Count */}
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <label className="block text-[12px] text-[#9A9A9A] mb-1">
                Expense Department
              </label>
              <select className="w-full border border-gray-300 rounded-sm text-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-400">
                <option>Doctor</option>
                <option>Nurse</option>
                <option>Staff</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-[12px] text-[#9A9A9A] mb-1">
                Employee Count
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-sm text-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-400"
                defaultValue="50"
                placeholder="Enter count"
              />
            </div>
          </div>

          {/* Middle Row: Date & Bonus */}
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <label className="block text-[12px] text-[#9A9A9A] mb-1">
                Date
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-sm text-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-400"
                defaultValue="2025-05-03"
              />
            </div>
            <div className="flex-1">
              <label className="block text-[12px] text-[#9A9A9A] mb-1">
                Total Bonus Given
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-sm text-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-400"
                defaultValue="₹5000 /-"
                placeholder="Enter amount"
              />
            </div>
          </div>

          {/* Bottom Row: Note & Salary */}
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <label className="block text-[12px] text-[#9A9A9A] mb-1">
                Note
              </label>
              <input
                type="text"
                placeholder="Add note"
                className="w-full border border-gray-300 rounded-sm text-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>
            <div className="flex-1">
              <label className="block text-[12px] text-[#9A9A9A] mb-1">
                Total Salary Amount
              </label>
              <input
                type="text"
                defaultValue="₹5000 /-"
                className="w-full border border-gray-300 rounded-sm text-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>
          </div>
        </div>

        {/* Right Upload Section (optional future use) */}
       
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 pt-5">
        <button
          type="button"
          className="w-full sm:w-auto px-6 py-2 rounded bg-gray-100 text-gray-700 font-medium border border-gray-200 hover:bg-gray-200"
        >
          Clear All
        </button>
        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-2 rounded bg-blue-600 text-white font-medium hover:bg-blue-700"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default AddNewExpenses;
