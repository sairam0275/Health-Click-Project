"use client";
import React, { useState, useMemo } from "react";
import { Bell } from "lucide-react";
import Link from "next/link";

const data = [
  {
    manufacturer: "Dakota Carter",
    supplier: "Nancy Nunez",
    type: "Non Pharmacy",
    drug: "Anti biology",
    medicine: "Crousine",
    company: "TATA",
    status: "Active",
  },
  {
    manufacturer: "Marley Scott",
    supplier: "Amanda Cannon",
    type: "Non Pharmacy",
    drug: "Antiquide",
    medicine: "Crousine",
    company: "TATA",
    status: "In Active",
  },
  {
    manufacturer: "Charlie Lee",
    supplier: "Mario Wallace",
    type: "Pharmacy",
    drug: "Antiquide",
    medicine: "Crousine",
    company: "TATA",
    status: "Active",
  },
  {
    manufacturer: "Hayden Thompson",
    supplier: "Madeline Lin",
    type: "Non Pharmacy",
    drug: "Anti biology",
    medicine: "Crousine",
    company: "TATA",
    status: "In Active",
  },
  {
    manufacturer: "Olivia James",
    supplier: "Mark Gates",
    type: "Pharmacy",
    drug: "Painkiller",
    medicine: "Paracetamol",
    company: "Cipla",
    status: "Active",
  },
  {
    manufacturer: "Sophia Allen",
    supplier: "Emily Carter",
    type: "Non Pharmacy",
    drug: "Vitamin",
    medicine: "B-Complex",
    company: "Sun Pharma",
    status: "In Active",
  },
];

const MedicalSuppliers = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Filtered data based on search
  const filteredData = useMemo(() => {
    return data.filter((row) =>
      Object.values(row).some((val) =>
        val.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="p-4 sm:p-6 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">
        <h1 className="text-lg sm:text-xl font-semibold">Medical Suppliers</h1>
        <div className="flex items-center space-x-3 text-sm text-gray-600">
          <Bell className="w-5 h-5 text-gray-500" />
          <div className="text-right">
            <div className="font-medium">Welcome, Admin</div>
            <div className="text-xs text-gray-400">Wed, 03 May 2025</div>
          </div>
        </div>
      </div>

      {/* Card */}
      <div className="bg-white rounded-lg shadow p-4">
        {/* Card Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-4">
          <h2 className="font-medium">Staff Details</h2>
          <span className="text-sm text-gray-500">
            Total - {filteredData.length}
          </span>
        </div>

        {/* Search + Actions */}
        <div className="flex flex-col md:flex-row justify-between gap-3 mb-4">
          {/* Search */}
          <div className="flex items-center w-full md:w-1/3">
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
            <button className="border rounded px-3 py-1 text-sm">
              Filter
            </button>
            <button className="border rounded px-3 py-1 text-sm">
              Download
            </button>
            <button className="border rounded px-3 py-1 text-sm">
              View History
            </button>
            <Link
              href="/pharmacy/medicalsuppliers/addsuppliers"
              className="bg-blue-600 text-white rounded px-3 py-2 text-sm"
            >
              Add New Staff
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-left bg-gray-50">
                <th className="p-2">Manufacturer Name</th>
                <th className="p-2">Supplier Name</th>
                <th className="p-2">Pharmacy or Non Pharmacy</th>
                <th className="p-2">Drug Name</th>
                <th className="p-2">Medicine Name</th>
                <th className="p-2">Company Name</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {currentData.length > 0 ? (
                currentData.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-100">
                    <td className="p-2">{row.manufacturer}</td>
                    <td className="p-2">{row.supplier}</td>
                    <td className="p-2">{row.type}</td>
                    <td className="p-2">{row.drug}</td>
                    <td className="p-2">{row.medicine}</td>
                    <td className="p-2">{row.company}</td>
                    <td className="p-2">
                      <span
                        className={`px-1 py-1 rounded text-xs ${
                          row.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : " text-gray-700"
                        }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="text-center py-4 text-gray-500"
                  >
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
              className="border rounded px-2 py-1"
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={5}>5 Items per page</option>
              <option value={10}>10 Items per page</option>
              <option value={25}>25 Items per page</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <button
              className="px-2 py-1 border rounded disabled:opacity-50"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              {"<"}
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`px-2 py-1 border rounded ${
                  currentPage === i + 1 ? "bg-gray-200" : ""
                }`}
                onClick={() => handlePageChange(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button
              className="px-2 py-1 border rounded disabled:opacity-50"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              {">"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalSuppliers;
