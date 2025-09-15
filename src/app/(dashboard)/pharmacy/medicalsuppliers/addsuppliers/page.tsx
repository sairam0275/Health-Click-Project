"use client";
import React, { useState } from "react";
import { FiBell } from "react-icons/fi";

export default function AddNewMedicine() {
  // States for each field
  const [manufacturerName, setManufacturerName] = useState("");
  const [supplierName, setSupplierName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [medicineName, setMedicineName] = useState("");
  const [drugName, setDrugName] = useState("");
  const [type, setType] = useState("");

  const clearAll = () => {
    setManufacturerName("");
    setSupplierName("");
    setCompanyName("");
    setMedicineName("");
    setDrugName("");
    setType("");
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#f8fafc] p-4 sm:p-6">
      {/* Top Navigation Breadcrumb */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg sm:text-xl">
            Add New Medicine
          </h2>
          <nav className="text-gray-400 text-sm mt-1">
            Medical Suppliers &gt;{" "}
            <span className="text-gray-600">Add New Medicine</span>
          </nav>
        </div>
        <div className="flex items-center space-x-4 text-gray-600 text-xs sm:text-sm font-semibold">
          <button title="Notification" className="hover:text-gray-900">
            <FiBell size={18} />
          </button>
          <div className="text-right">
            <p className="font-semibold text-gray-900">Welcome, Admin</p>
            <p className="text-xs text-gray-500 mt-0.5">Wed, 03 May 2025</p>
          </div>
        </div>
      </header>

      {/* Form Card */}
      <div className="flex-1 flex justify-center">
        <div className="w-full max-w-4xl bg-white rounded-xl shadow p-6 sm:p-8">
          <form>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-8">
              {/* Manufacturer Name */}
              <div>
                <label className="block text-gray-600 text-sm mb-2">
                  Manufacturer Name
                </label>
                <input
                  type="text"
                  value={manufacturerName}
                  onChange={(e) => setManufacturerName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded bg-gray-50 placeholder-gray-400 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter manufacturer"
                />
              </div>

              {/* Supplier Name */}
              <div>
                <label className="block text-gray-600 text-sm mb-2">
                  Supplier Name
                </label>
                <input
                  type="text"
                  value={supplierName}
                  onChange={(e) => setSupplierName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded bg-gray-50 placeholder-gray-400 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter supplier"
                />
              </div>

              {/* Company Name */}
              <div>
                <label className="block text-gray-600 text-sm mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded bg-gray-50 placeholder-gray-400 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Placeholder"
                />
              </div>

              {/* Medicine Name */}
              <div>
                <label className="block text-gray-600 text-sm mb-2">
                  Medicine Name
                </label>
                <input
                  type="text"
                  value={medicineName}
                  onChange={(e) => setMedicineName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded bg-gray-50 placeholder-gray-400 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Placeholder"
                />
              </div>

              {/* Drug Name */}
              <div>
                <label className="block text-gray-600 text-sm mb-2">
                  Drug Name
                </label>
                <input
                  type="text"
                  value={drugName}
                  onChange={(e) => setDrugName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded bg-gray-50 placeholder-gray-400 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Placeholder"
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-gray-600 text-sm mb-2">Type</label>
                <input
                  type="text"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded bg-gray-50 placeholder-gray-400 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Pharmacy"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
              <button
                type="button"
                onClick={clearAll}
                className="px-6 py-2 rounded bg-gray-100 text-gray-700 font-medium border border-gray-200 hover:bg-gray-200"
              >
                Clear All
              </button>
              <button
                type="submit"
                className="px-8 py-2 rounded bg-blue-600 text-white font-medium hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
