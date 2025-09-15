"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FiBell } from "react-icons/fi";

interface MedicalItem {
  id: number;
  itemName: string;
  supplierName: string;
  manufacturer: string;
  itemType: string;
  batch: string;
  openingStock: string | number;
  currentStock: number;
  expiryBy: string;
  status: "Active" | "In Active";
}

const medicalItems: MedicalItem[] = [
  { id: 1, itemName: "Glouse", supplierName: "Dakota Carter", manufacturer: "Dakota Carter", itemType: "Disposable", batch: "688FMFK", openingStock: 500, currentStock: 42, expiryBy: "15/05/2025", status: "Active" },
  { id: 2, itemName: "Scissors", supplierName: "Marley Scott", manufacturer: "Dakota Carter", itemType: "Reuseable", batch: "688FMFK", openingStock: 485, currentStock: 42, expiryBy: "15/05/2025", status: "In Active" },
  { id: 3, itemName: "Knife", supplierName: "Charlie Lee", manufacturer: "Charlie Lee", itemType: "Diagnostic", batch: "688FMFK", openingStock: 300, currentStock: 42, expiryBy: "15/05/2025", status: "Active" },
  { id: 4, itemName: "Mask", supplierName: "Hayden Thompson", manufacturer: "Charlie Lee", itemType: "Instrument", batch: "688FMFK", openingStock: "7000", currentStock: 42, expiryBy: "15/05/2025", status: "Active" },
];

const MedicalInventory = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const filteredItems = medicalItems.filter((item) => {
    const matchesSearch =
      item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.itemType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.batch.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter ? item.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 flex flex-col">
      {/* Header */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg">Medical Item Inventory</h2>
          <nav className="text-gray-400 text-sm mt-1">
            Pharmacy &gt; <span className="text-gray-600">Medical Item Inventory</span>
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

      {/* Content */}
      <section className="bg-white rounded-md shadow-sm p-4 flex-grow">
        {/* Top Controls */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
          <div className="text-sm font-semibold text-gray-700">
            Medical Items <span className="font-normal text-gray-400 ml-1">Total 500</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {/* Search */}
            <div className="relative flex-1 min-w-[180px]">
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-sm rounded border border-gray-300 py-1.5 pl-8 pr-3 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <svg
                className="w-4 h-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>

            {/* Filter */}
            <button className="text-sm border border-gray-300 rounded px-3 py-1">Filter</button>
            {/* Download */}
            <button className="text-sm border border-gray-300 rounded px-3 py-1">Download</button>
            {/* Add */}
            <Link href="/pharmacy/medicalitem/addnewitem" className="bg-blue-600 text-white text-sm rounded px-3 py-1 text-center">
              Add New Item
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-700 min-w-[800px]">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2 px-2">Sl.NO</th>
                <th className="py-2 px-3">Item Name</th>
                <th className="py-2 px-3">Supplier name</th>
                <th className="py-2 px-3">Manufacturer</th>
                <th className="py-2 px-3">Item Type</th>
                <th className="py-2 px-3">Batch</th>
                <th className="py-2 px-3 text-center">Opening Stock</th>
                <th className="py-2 px-3 text-center">Current Stock</th>
                <th className="py-2 px-3">Expiry By</th>
                <th className="py-2 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <tr key={item.id} className=" last:border-0">
                  <td className="px-2 py-2">{item.id}</td>
                  <td className="px-3 py-2">
                    <Link href="/pharmacy/medicalitem/itemdetails">{item.itemName}</Link>
                  </td>
                  <td className="px-3 py-2">{item.supplierName}</td>
                  <td className="px-3 py-2">{item.manufacturer}</td>
                  <td className="px-3 py-2">{item.itemType}</td>
                  <td className="px-3 py-2">{item.batch}</td>
                  <td className="px-3 py-2 text-center">{item.openingStock}</td>
                  <td className="px-3 py-2 text-center">{item.currentStock}</td>
                  <td className="px-3 py-2">{item.expiryBy}</td>
                  <td className="px-3 py-2 text-center">
                    <StatusDropdown currentStatus={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <select className="border rounded text-xs px-2 py-1">
              <option>13</option>
              <option>20</option>
              <option>30</option>
              <option>50</option>
            </select>
            <span>Items per page</span>
          </div>
          <Pagination totalPages={5} currentPage={1} />
        </div>
      </section>
    </div>
  );
};

interface StatusDropdownProps {
  currentStatus: "Active" | "In Active";
}

const StatusDropdown: React.FC<StatusDropdownProps> = ({ currentStatus }) => {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState(currentStatus);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className={`text-xs font-medium px-3 py-1 rounded-full ${
          status === "Active" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"
        }`}
      >
        {status}
      </button>
      {open && (
        <ul className="absolute right-0 mt-1 bg-white border rounded shadow text-xs z-50">
          {["Active", "In Active"].map((s) => (
            <li key={s}>
              <button
                className="px-3 py-1 w-full text-left hover:bg-gray-100"
                onClick={() => {
                  setStatus(s as "Active" | "In Active");
                  setOpen(false);
                }}
              >
                {s}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

interface PaginationProps {
  totalPages: number;
  currentPage: number;
}

const Pagination: React.FC<PaginationProps> = ({ totalPages, currentPage }) => {
  return (
    <div className="flex gap-1 text-gray-500 flex-wrap">
      <span className="cursor-pointer px-2">&lt;</span>
      {[...Array(totalPages)].map((_, i) => (
        <span
          key={i}
          className={`cursor-pointer px-2 rounded ${
            currentPage === i + 1 ? "bg-blue-500 text-white" : "hover:bg-gray-100"
          }`}
        >
          {i + 1}
        </span>
      ))}
      <span className="cursor-pointer px-2">&gt;</span>
    </div>
  );
};

export default MedicalInventory;
