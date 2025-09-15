"use client";
import React, { useState, useMemo, useEffect } from "react";
import { FiBell } from "react-icons/fi";
import Link from "next/link";

interface Expense {
  id: number;
  vendor: string;
  type: string;
  date: string;
  payment: string;
  amount: string;
}

const DATA: Expense[] = [
  { id: 1, vendor: "Dakota Carter", type: "Plumber", date: "05/04/2025", payment: "Cash", amount: "₹5000 /-" },
  { id: 2, vendor: "Marley Scott", type: "Electricity", date: "05/04/2025", payment: "Bank Transfer", amount: "₹5000 /-" },
  { id: 3, vendor: "Charlie Lee", type: "Wiring", date: "05/04/2025", payment: "Check", amount: "₹5000 /-" },
  { id: 4, vendor: "Hayden Thompson", type: "Wiring", date: "05/04/2025", payment: "Online Payment", amount: "₹5000 /-" },
  { id: 5, vendor: "Bailey Robinson", type: "Wiring", date: "05/04/2025", payment: "Cash", amount: "₹5000 /-" },
  { id: 6, vendor: "Jesse Reddy", type: "Wiring", date: "05/04/2025", payment: "Cash", amount: "₹5000 /-" },
  { id: 7, vendor: "Marley Johnson", type: "Wiring", date: "05/04/2025", payment: "Cash", amount: "₹5000 /-" },
  { id: 8, vendor: "Charlie Ahuja", type: "Wiring", date: "05/04/2025", payment: "Cash", amount: "₹5000 /-" },
  { id: 9, vendor: "Dakota Scott", type: "Wiring", date: "05/04/2025", payment: "Cash", amount: "₹5000 /-" },
  { id: 10, vendor: "Jordan Martinez", type: "Wiring", date: "05/04/2025", payment: "Cash", amount: "₹5000 /-" },
  { id: 11, vendor: "Rowan Davis", type: "Wiring", date: "05/04/2025", payment: "Cash", amount: "₹5000 /-" },
  { id: 12, vendor: "Jesse Parker", type: "Wiring", date: "05/04/2025", payment: "Cash", amount: "₹5000 /-" },
  { id: 13, vendor: "Cameron Evans", type: "Wiring", date: "05/04/2025", payment: "Cash", amount: "₹5000 /-" },
];

export default function HospitalExpenses() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(13);

  // Filtering logic
  const filteredData = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return DATA;
    return DATA.filter((row) =>
      Object.values(row).some((val) =>
        String(val ?? "").toLowerCase().includes(q)
      )
    );
  }, [search]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(1);
  }, [currentPage, totalPages]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="p-4 sm:p-6 w-full">
      {/* Header */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg">Hospital Expenses</h2>
          <nav className="text-gray-400 text-sm mt-1">
            Expenses &gt; <span className="text-gray-600">Hospital Expenses</span>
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

      {/* Card */}
      <div className="bg-white rounded-lg shadow p-4">
        {/* Card Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-medium">Doctor Details</h2>
        </div>

        {/* Search + Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          {/* Search */}
          <div className="w-full sm:w-1/3">
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full border rounded px-3 py-2 text-sm"
            />
          </div>
          {/* Buttons */}
          <div className="flex flex-wrap gap-2">
            <button className="border rounded px-3 py-2 text-sm">Filter</button>
            <button className="border rounded px-3 py-2 text-sm">Download</button>
            <Link href="/expenses/hospitalexpenses/addnewexpenses">
              <button className="bg-blue-600 text-white rounded px-4 py-2 text-sm">
                Add New Expenses
              </button>
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-left text-gray-400">
                <th className="p-2">Sl.No</th>
                <th className="p-2">Vendor Name</th>
                <th className="p-2">Expense Type</th>
                <th className="p-2">Date</th>
                <th className="p-2">Mode of Payment</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentData.length > 0 ? (
                currentData.map((row, i) => (
                  <tr key={row.id} className="hover:bg-gray-100">
                    <td className="p-2">{startIndex + i + 1}</td>
                    <td className="p-2">
                      <Link href="/expenses/hospitalexpenses/expensedetails">{row.vendor}</Link>
                    </td>
                    <td className="p-2">{row.type}</td>
                    <td className="p-2">{row.date}</td>
                    <td className="p-2">{row.payment}</td>
                    <td className="p-2">{row.amount}</td>
                    <td className="p-2 text-blue-600 cursor-pointer">Edit</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-6 text-gray-500">
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-4 text-sm">
          <div>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border rounded px-2 py-1"
            >
              <option value={13}>13 Items per page</option>
              <option value={25}>25 Items per page</option>
              <option value={50}>50 Items per page</option>
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              className="px-2 py-1 border rounded"
              disabled={currentPage === 1}
            >
              {"<"}
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => handlePageChange(i + 1)}
                className={`px-2 py-1 border rounded ${
                  currentPage === i + 1 ? "bg-gray-200" : ""
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              className="px-2 py-1 border rounded"
              disabled={currentPage === totalPages}
            >
              {">"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
