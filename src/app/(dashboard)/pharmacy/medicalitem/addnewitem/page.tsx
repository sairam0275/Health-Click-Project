// app/add-medicine/page.tsx
"use client";
import React from "react";
import { FiBell } from "react-icons/fi";

export default function AddMedicinePage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-6 pt-6">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg">
            Add New Medicine
          </h2>
          <nav className="text-gray-400 text-sm mt-1">
            Medicine inventory &gt;{" "}
            <span className="text-gray-600">Add New Medicine</span>
          </nav>
        </div>
        <div className="flex items-center space-x-4 text-gray-600 text-xs font-semibold">
          <button
            title="Notification"
            className="hover:text-gray-900 p-2 rounded-full hover:bg-gray-100"
          >
            <FiBell size={18} />
          </button>
          <div className="text-right">
            <p className="font-semibold text-gray-900">Welcome, Admin</p>
            <p className="text-xs text-gray-500 mt-0.5">Wed, 03 May 2025</p>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Big Card */}
          <div className="lg:col-span-4 bg-white rounded-xl shadow-sm p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* LEFT INNER COLUMN */}
              <div className="flex flex-col gap-4">
                {/* Row with 2 inputs */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <label className="block text-xs text-black mb-2">
                      Medicine Name
                    </label>
                    <input
                      type="text"
                      placeholder="Paracetamol"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>

                  <div className="flex-1">
                    <label className="block text-xs text-black mb-2">
                      Generic Name
                    </label>
                    <input
                      type="text"
                      placeholder="Acetaminophen"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-200"
                    />
                  </div>
                </div>

                {/* Medicine Type */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Medicine Type
                  </label>
                  <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                    <option>General Use</option>
                  </select>
                </div>

                {/* Unit of Measurement */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Unit of Measurement (UOM)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      placeholder="40"
                      className="w-full sm:w-28 border border-gray-300 rounded-md px-3 py-2 text-sm"
                    />
                    <button className="px-3 py-2 border border-gray-300 rounded-md text-sm">
                      Count
                    </button>
                    <select className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm">
                      <option>Strips</option>
                    </select>
                  </div>
                </div>

                {/* Reorder Level */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Reorder Level (for alert)
                  </label>
                  <div className="flex">
                    <input
                      type="text"
                      placeholder="14"
                      className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 text-sm focus:outline-none"
                    />
                    <div className="border border-gray-300 rounded-r-md px-3 py-2 text-sm bg-gray-50">
                      Count
                    </div>
                  </div>
                </div>

                {/* Expiry Date */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                </div>

                {/* Manufacturer */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Manufacturer Name
                  </label>
                  <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                    <option>Babu</option>
                  </select>
                </div>

                {/* Storage Location */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Storage Location
                  </label>
                  <input
                    type="text"
                    placeholder="Store room A1"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* RIGHT INNER COLUMN */}
              <div className="flex flex-col gap-4">
                {/* Item Code */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Item Code
                  </label>
                  <input
                    type="text"
                    placeholder="Placeholder"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Category
                  </label>
                  <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                    <option>Surgical Instrument</option>
                  </select>
                </div>

                {/* Opening Stock */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Opening Stock
                  </label>
                  <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                    <option>Nuclear cardiology</option>
                  </select>
                </div>

                {/* Reorder Quantity */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Reorder Quantity
                  </label>
                  <div className="flex">
                    <input
                      type="text"
                      placeholder="40"
                      className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 text-sm focus:outline-none"
                    />
                    <div className="border border-gray-300 rounded-r-md px-3 py-2 text-sm bg-gray-50">
                      Count
                    </div>
                  </div>
                </div>

                {/* HSN Code */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    HSN Code
                  </label>
                  <input
                    type="text"
                    placeholder="Placeholder"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                </div>

                {/* Supplier Name */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Supplier Name
                  </label>
                  <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                    <option>Buji</option>
                  </select>
                </div>

                {/* Composition */}
                <div>
                  <label className="block text-xs text-black mb-2">
                    Composition / Drug Combination
                  </label>
                  <input
                    type="text"
                    placeholder="xxxx"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrow Card */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm p-6">
            <div className="flex flex-col gap-4">
              {/* Batch No */}
              <div>
                <label className="block text-xs text-black mb-2">Batch No</label>
                <input
                  type="text"
                  placeholder="#JUB/2800"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                />
              </div>

              {/* Purchase Price */}
              <div>
                <label className="block text-xs text-black mb-2">
                  Purchase Price (per Unit)
                </label>
                <div className="flex">
                  <input
                    type="text"
                    placeholder="800"
                     className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                  <div className="border border-gray-300 rounded-r-md px-3 py-2 text-sm bg-gray-50">
                    INR
                  </div>
                </div>
              </div>

              {/* MRP */}
              <div>
                <label className="block text-xs text-black mb-2">
                  MRP (per Unit)
                </label>
                <div className="flex">
                  <input
                    type="text"
                    placeholder="800"
                     className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                  <div className="border border-gray-300 rounded-r-md px-3 py-2 text-sm bg-gray-50">
                    INR
                  </div>
                </div>
              </div>

              {/* Tax Rate */}
              <div>
                <label className="block text-xs text-black mb-2">Tax Rate</label>
                <div className="flex">
                  <input
                    type="text"
                    placeholder="12"
                 className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                  <div className="border border-gray-300 rounded-r-md px-3 py-2 text-sm bg-gray-50">
                    %
                  </div>
                </div>
              </div>

              {/* Total Purchased Price */}
              <div>
                <label className="block text-xs text-black mb-2">
                  Total Purchased Price
                </label>
                <div className="flex">
                  <input
                    type="text"
                    placeholder="8000"
                     className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                  <div className="border border-gray-300 rounded-r-md px-3 py-2 text-sm bg-gray-50">
                    INR
                  </div>
                </div>
              </div>

              {/* Remarks */}
              <div>
                <label className="block text-xs text-black mb-2">Remarks</label>
                <textarea
                  placeholder="Type here..."
                  className="w-full h-28 border border-gray-300 rounded-md px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3">
          <button className="px-4 py-2 border border-gray-300 rounded-md text-sm bg-white">
            Clear All
          </button>
          <button className="px-6 py-2 rounded-md text-sm bg-blue-600 text-white">
            Save
          </button>
        </div>
      </main>
    </div>
  );
}
