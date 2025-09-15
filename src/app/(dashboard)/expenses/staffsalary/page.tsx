"use client";
import React from "react";
import { FiBell } from "react-icons/fi";
import Link from "next/link";

const staffSalaries = [
  { id: 1, department: "Doctors", count: "50 People", date: "15/05/2025", bonus: "NBA", salary: "₹5000 /-" },
  { id: 2, department: "Nurses", count: "50 People", date: "15/05/2025", bonus: "₹5000 /-", salary: "₹5000 /-" },
  { id: 3, department: "Receptionist", count: "50 People", date: "15/05/2025", bonus: "₹5000 /-", salary: "₹5000 /-" },
  { id: 4, department: "Staff", count: "41 People", date: "15/05/2025", bonus: "₹5000 /-", salary: "₹5000 /-" },
  { id: 5, department: "Lab Technician", count: "50 People", date: "15/05/2025", bonus: "₹5000 /-", salary: "₹5000 /-" },
  { id: 6, department: "Supporting Staff", count: "50 People", date: "15/05/2025", bonus: "₹5000 /-", salary: "₹5000 /-" },
  { id: 7, department: "Ward Incharge", count: "50 People", date: "15/05/2025", bonus: "₹5000 /-", salary: "₹5000 /-" },
];

const StaffSalary: React.FC = () => {
  return (
    <div className="bg-[#F6F8FB] min-h-screen p-4 sm:p-6 font-sans text-gray-700">
      {/* Header */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg sm:text-xl">Staff Salary</h2>
        </div>
        <div className="flex items-center space-x-3 text-gray-600 text-xs sm:text-sm font-semibold">
          <button title="Notification" className="hover:text-gray-900">
            <FiBell size={18} />
          </button>
          <div className="text-right">
            <p className="font-semibold text-gray-900">Welcome, Admin</p>
            <p className="text-xs text-gray-500 mt-0.5">Wed, 03 May 2025</p>
          </div>
        </div>
      </header>

      {/* Card */}
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
        {/* Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-3">
          <h2 className="text-sm font-medium text-gray-700">All Department Expenses</h2>

          <div className="flex flex-wrap gap-2 items-center">
            {/* Search */}
            <div className="flex items-center border border-gray-300 rounded text-xs text-gray-500 px-2 py-1 w-full sm:w-auto">
              <svg
                className="w-4 h-4 mr-1 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search"
                className="outline-none bg-transparent w-full sm:w-40 text-xs"
              />
            </div>

            {/* Filter */}
            <button
              type="button"
              className="flex items-center space-x-1 border border-gray-300 px-2 py-1 rounded text-xs text-gray-600 hover:bg-gray-100"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <span>Filter</span>
            </button>

            {/* Download */}
            <select
              className="border border-gray-300 rounded px-2 py-1 text-xs text-gray-600 cursor-pointer"
              aria-label="Download options"
              defaultValue=""
            >
              <option value="" disabled>
                Download
              </option>
              <option value="csv">CSV</option>
              <option value="pdf">PDF</option>
              <option value="xls">XLS</option>
            </select>

            {/* Add Button */}
            <Link href="/expenses/staffsalary/addstaffexpenses">
              <button className="bg-blue-600 hover:bg-blue-700 transition text-white text-xs sm:text-sm px-3 py-1.5 rounded w-full sm:w-auto">
                Add New Expenses
              </button>
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead>
              <tr className="text-gray-700 font-semibold bg-gray-50">
                <th className="py-3 px-4">Sl.No</th>
                <th className="py-3 px-4">Department Name</th>
                <th className="py-3 px-4">Count</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Bonus</th>
                <th className="py-3 px-4">Salary</th>
              </tr>
            </thead>
            <tbody>
              {staffSalaries.map((item) => (
                <tr key={item.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4">{item.id}.</td>
                  <td className="py-3 px-4">{item.department}</td>
                  <td className="py-3 px-4">{item.count}</td>
                  <td className="py-3 px-4">{item.date}</td>
                  <td className="py-3 px-4">{item.bonus}</td>
                  <td className="py-3 px-4">{item.salary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-6 text-xs text-gray-400 gap-2">
          <div className="inline-flex items-center gap-1 border border-gray-200 rounded px-2 py-1">
            <select className="bg-transparent outline-none text-gray-400 cursor-pointer text-xs">
              <option>13</option>
            </select>
            <span>Items per page</span>
          </div>
          <nav className="inline-flex space-x-2 items-center">
            <button disabled className="text-gray-300 cursor-not-allowed">
              {"<"}
            </button>
            <button className="font-semibold border-b border-blue-600">1</button>
            <button className="hover:text-blue-600">2</button>
            <button className="hover:text-blue-600">3</button>
            <button className="hover:text-blue-600">4</button>
            <button className="hover:text-blue-600">5</button>
            <button className="hover:text-blue-600">{">"}</button>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default StaffSalary;
