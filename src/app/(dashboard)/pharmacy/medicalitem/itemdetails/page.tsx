"use client";

import React, { useState } from "react";
import { FiBell } from "react-icons/fi";

const ItemDetails = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isActive, setIsActive] = useState(true);

  // Sample Data
  const item = {
    name: "Glouse",
    type: "Disposable",
    category: "General /use",
    itemCode: "9348fjr73",
    hsnCode: "PH7802",
    expiryDate: "15/02/2025",
    manufacturer: "Ronald Martin",
    supplier: "Ronald Martin",
    contactNumber: "+3461050601520",
    unitMeasure: "Box",
    purchasePrice: "500/-",
    mrp: "500/-",
    stockOverview: {
      openingStock: 82,
      remainingStock: 52,
      damaged: 5,
      returned: 0,
      consumed: 480,
      reOrderLevel: 48,
      reOrderQuantity: 480,
      location: "Madhapur, Hyderabad, Store Room A1",
    },
    remarks: `It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.`,
  };

  return (
    <div className="p-4 sm:p-6 font-sans max-w-[1200px] mx-auto bg-[#f9fafc]">
      {/* Header */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between gap-3 sm:gap-0 items-start sm:items-center">
        {/* Left side */}
        <div>
          <h2 className="text-gray-800 text-lg">Medical Item Inventory</h2>
          <nav className="text-gray-400 text-sm mt-1">
            Pharmacy &gt;{" "}
            <span className="text-gray-600">Medical Item Inventory</span>
          </nav>
        </div>

        {/* Right side with Bell Icon */}
        <div className="flex items-center space-x-4 text-gray-600 text-xs sm:text-sm font-semibold w-full sm:w-auto justify-between sm:justify-end">
          <button title="Notification" className="hover:text-gray-900">
            <FiBell size={18} />
          </button>
          <div className="text-right">
            <p className="font-semibold text-gray-900">Welcome, Admin</p>
            <p className="text-xs text-gray-500 mt-0.5">Wed, 03 May 2025</p>
          </div>
        </div>
      </header>

      {/* Header with Item Name and Toggle */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>{isActive ? "Active" : "Inactive"}</span>
          {/* Toggle Switch */}
          <label className="relative inline-block w-10 h-5">
            <input
              type="checkbox"
              checked={isActive}
              onChange={() => setIsActive(!isActive)}
              className="opacity-0 w-0 h-0"
            />
            <span
              className={`absolute cursor-pointer inset-0 rounded-full transition duration-400 ${
                isActive ? "bg-green-400" : "bg-gray-200"
              }`}
            ></span>
            <span
              className={`absolute h-4 w-4 left-0.5 bottom-0.5 bg-white rounded-full transition duration-400 ${
                isActive ? "translate-x-5" : ""
              }`}
            ></span>
          </label>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-5 overflow-x-auto text-sm">
        {["overview", "transfer", "history"].map((tab) => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`mr-6 pb-2 cursor-pointer whitespace-nowrap ${
              activeTab === tab
                ? "border-b-2 border-blue-600 text-blue-600 font-semibold"
                : "text-gray-500"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </div>
        ))}
      </div>

      {/* Overview */}
      {activeTab === "overview" && (
        <>
          {/* Stock Overview */}
          <div className="bg-white p-5 rounded-md shadow-sm mb-8">
            <div className="font-semibold mb-3">
              Stock Overview ~ {item.stockOverview.location}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[
                { label: "Opening Stock", value: item.stockOverview.openingStock, color: "bg-blue-100" },
                { label: "Remaining Stock", value: item.stockOverview.remainingStock, color: "bg-green-100" },
                { label: "Damaged", value: item.stockOverview.damaged, color: "bg-purple-100" },
                { label: "Returned", value: item.stockOverview.returned, color: "bg-yellow-100" },
                { label: "Consumed", value: item.stockOverview.consumed, color: "bg-orange-200" },
                { label: "Re Order Level", value: item.stockOverview.reOrderLevel, color: "bg-orange-200" },
                { label: "Re Order Quantity", value: item.stockOverview.reOrderQuantity, color: "bg-orange-200" },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className={`w-5 h-5 ${color} rounded`}></div>
                  <div className="text-xs">
                    <div>{label}</div>
                    <div className="font-semibold">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Details Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Primary Details */}
            <div className="bg-white p-5 rounded-md shadow-sm">
              <div className="font-bold text-blue-600 mb-3">Primary Details</div>
              <div><b>Name</b> <span className="float-right text-gray-500">{item.name}</span></div>
              <div><b>Type</b> <span className="float-right text-gray-500">{item.type}</span></div>
              <div><b>Category</b> <span className="float-right text-gray-500">{item.category}</span></div>
            </div>

            {/* Numbers & Exp Date */}
            <div className="bg-white p-5 rounded-md shadow-sm">
              <div className="font-bold text-blue-600 mb-3">Numbers & Exp Date</div>
              <div><b>Item Code/ SKU</b> <span className="float-right text-gray-500">{item.itemCode}</span></div>
              <div><b>HSN Code</b> <span className="float-right text-gray-500">{item.hsnCode}</span></div>
              <div><b>Expiry Date</b> <span className="float-right text-gray-500">{item.expiryDate}</span></div>
            </div>

            {/* Manufacturer */}
            <div className="bg-white p-5 rounded-md shadow-sm">
              <div className="font-bold text-blue-600 mb-3">Manufacturer</div>
              <div><b>Manufacturer</b> <span className="float-right text-gray-500">{item.manufacturer}</span></div>
              <div><b>Supplier name</b> <span className="float-right text-gray-500">{item.supplier}</span></div>
              <div><b>Contact Number</b> <span className="float-right text-gray-500">{item.contactNumber}</span></div>
            </div>

            {/* Price */}
            <div className="bg-white p-5 rounded-md shadow-sm">
              <div className="font-bold text-blue-600 mb-3">Price</div>
              <div><b>Unit of Measure</b> <span className="float-right text-gray-500">{item.unitMeasure}</span></div>
              <div><b>Purchase Price</b> <span className="float-right text-gray-500">{item.purchasePrice}</span></div>
              <div><b>MRP</b> <span className="float-right text-gray-500">{item.mrp}</span></div>
            </div>
          </div>

          {/* Remarks Section */}
          <div className="mt-10 bg-white p-5 rounded-md shadow-sm">
            <div className="font-bold text-blue-600 mb-3">
              Remarks{" "}
              <span className="font-normal text-gray-400 text-xs">14-11-2025</span>
            </div>
            <div className="text-gray-500 text-sm leading-relaxed">{item.remarks}</div>
          </div>
        </>
      )}

      {/* Transfer */}
      {activeTab === "transfer" && (
        <div className="bg-white p-5 rounded-md shadow-sm overflow-x-auto">
          <div className="text-lg font-semibold mb-4">Transferred Items</div>
          <table className="w-full text-sm text-left text-gray-500 min-w-[600px]">
            <thead className="text-xs text-gray-500 uppercase">
              <tr>
                <th className="px-6 py-3">Item Name</th>
                <th className="px-6 py-3">QTY</th>
                <th className="px-6 py-3">Batch No</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Notes</th>
                <th className="px-6 py-3">Branch Location</th>
              </tr>
            </thead>
            <tbody>
              {[ {
              itemName: "Paracetamol",
              qty: "Cardiology",
              batchNo: "Kristy Tate",
              date: "15/05/2025",
              notes:
                "It is a long established fact that a reader will be distracted by the readable content...",
              location: "Madhapur, Hyderabad",
            },
            {
              itemName: "Jamie",
              qty: "Cardiology",
              batchNo: "Al Zhang",
              date: "15/05/2025",
              notes:
                "It is a long established fact that a reader will be distracted by the readable content...",
              location: "Jubli Hills, Madhapur",
            },
            {
              itemName: "Rowan",
              qty: "Cardiology",
              batchNo: "Miranda Zhang",
              date: "15/05/2025",
              notes:
                "It is a long established fact that a reader will be distracted by the readable content...",
              location: "Ameerpet, Madhapur",
            },
            {
              itemName: "Logan",
              qty: "Cardiology",
              batchNo: "Rhonda Curry",
              date: "15/05/2025",
              notes:
                "It is a long established fact that a reader will be distracted by the readable content...",
              location: "Madhapur, Hyderabad",
            },
            {
              itemName: "Drew",
              qty: "Cardiology",
              batchNo: "Shane Dawson",
              date: "15/05/2025",
              notes:
                "It is a long established fact that a reader will be distracted by the readable content...",
              location: "Jubli Hills, Madhapur",
            }, ].map((row, index) => (
                <tr key={index} className="bg-white hover:bg-gray-100">
                  <td className="px-6 py-4">{row.itemName}</td>
                  <td className="px-6 py-4">{row.qty}</td>
                  <td className="px-6 py-4">{row.batchNo}</td>
                  <td className="px-6 py-4">{row.date}</td>
                  <td className="px-6 py-4 truncate max-w-[150px]">{row.notes}</td>
                  <td className="px-6 py-4">{row.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* History */}
      {activeTab === "history" && (
        <div className="flex flex-col items-center w-full bg-white px-4 sm:px-6 py-10 rounded-md shadow-sm">
          <div className="w-full flex flex-col sm:flex-row max-w-3xl gap-6">
            {/* Timeline Bar */}
            <div className="flex sm:flex-col items-center sm:mr-6 relative">
              {/* Vertical Line */}
              <div className="absolute top-4 bottom-0 w-1 bg-gray-300 left-1/2 sm:left-1/2 transform -translate-x-1/2"></div>
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="relative z-10 my-4 sm:my-0">
                  <div
                    className={`w-4 h-4 rounded-full border-2 ${
                      i === 0 ? "bg-blue-500 border-blue-500" : "bg-white border-gray-400"
                    }`}
                  ></div>
                  {i !== 4 && <div className="hidden sm:block h-24"></div>}
                </div>
              ))}
            </div>

            {/* Cards */}
            <div className="flex-1 flex flex-col gap-6">
              {[ {
            name: "Ramu",
            date: "05/04/2025",
            note:
              "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. It is a long established fact that a reader will be distracted.",
          },
          {
            name: "Ramu",
            date: "05/04/2025",
            note:
              "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. It is a long established fact that a reader will be distracted.",
          },
          {
            name: "Ramu",
            date: "05/04/2025",
            note:
              "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. It is a long established fact that a reader will be distracted.",
          },
          {
            name: "Ramu",
            date: "05/04/2025",
            note:
              "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. It is a long established fact that a reader will be distracted.",
          },
 ].map((entry, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-md shadow-sm">
                  <div className="text-sm font-semibold text-gray-800">{entry.name}</div>
                  <div className="text-xs text-gray-400 mb-2">{entry.date}</div>
                  <div className="text-sm text-gray-600 leading-relaxed">{entry.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemDetails;
