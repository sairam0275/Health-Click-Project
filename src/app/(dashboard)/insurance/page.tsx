"use client";
import { useState } from "react";
import { FiBell } from "react-icons/fi";
import Link from "next/link";

type Provider = {
  companyName: string;
  providerName: string;
  groupingCount: number;
  location: string;
  status: "Active" | "In Active";
};

const providersData: Provider[] = [
  { companyName: "Dakota Carter", providerName: "George Adkins", groupingCount: 5, location: "Hyderabad", status: "Active" },
  { companyName: "Marley Scott", providerName: "John Palmer", groupingCount: 5000, location: "Hyderabad", status: "In Active" },
  { companyName: "Charlie Lee", providerName: "Genevieve Bowen", groupingCount: 80, location: "Hyderabad", status: "Active" },
  { companyName: "Hayden Thompson", providerName: "Dianne Rivera", groupingCount: 40, location: "Hyderabad", status: "Active" },
  { companyName: "Bailey Robinson", providerName: "Kelli Brady", groupingCount: 156, location: "Hyderabad", status: "Active" },
  { companyName: "Jesse Reddy", providerName: "Gloria White", groupingCount: 863, location: "Hyderabad", status: "Active" },
  { companyName: "Marley Johnson", providerName: "Katie Watson", groupingCount: 485, location: "Hyderabad", status: "Active" },
  { companyName: "Charlie Ahuja", providerName: "Jody Owens", groupingCount: 4635, location: "Hyderabad", status: "Active" },
  { companyName: "Dakota Scott", providerName: "Oliver Todd", groupingCount: 653, location: "Hyderabad", status: "In Active" },
  { companyName: "Jordan Martinez", providerName: "Rene Bowen", groupingCount: 653, location: "Hyderabad", status: "In Active" },
  { companyName: "Rowan Davis", providerName: "Kelly Tran", groupingCount: 693, location: "Hyderabad", status: "In Active" },
  { companyName: "Jesse Parker", providerName: "Kim Potter", groupingCount: 485, location: "Hyderabad", status: "In Active" },
  { companyName: "Cameron Evans", providerName: "", groupingCount: 0, location: "Hyderabad", status: "Active" },
];

export default function InsuranceProviders() {
  const [search, setSearch] = useState("");

  const filteredProviders = providersData.filter(
    (p) =>
      p.companyName.toLowerCase().includes(search.toLowerCase()) ||
      p.providerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-gray-700 font-sans px-4 sm:px-6 lg:px-8">
      {/* Title */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg">Insurance Providers</h2>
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

      {/* Card Container */}
      <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 drop-shadow-sm max-w-[98rem] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
          <div className="text-[14px] text-gray-800 font-normal">Insurance Providers Details</div>
          <div className="text-[14px] text-gray-800 font-normal">Total - 50</div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:max-w-[430px] ml-auto">
            <input
              type="search"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-grow border border-gray-300 rounded-md px-2 py-[6px] text-[12px] text-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-400"
              aria-label="Search Insurance Providers"
            />
            <button className="text-[11px] border border-gray-300 rounded-md px-2 py-1 text-gray-700 hover:bg-gray-100">
              Filter
            </button>
            <div className="relative inline-block text-left">
              <select
                className="border border-gray-300 rounded-md px-2 py-1 text-[11px] text-gray-700 bg-white cursor-pointer appearance-none"
                aria-label="Download Options"
                defaultValue=""
              >
                <option value="" disabled>
                  Download
                </option>
                <option>CSV</option>
                <option>Excel</option>
                <option>PDF</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                <svg
                  className="h-3 w-3 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="table-auto w-full text-[11px] text-gray-700">
            <thead className="text-[12px] text-gray-600 font-semibold">
              <tr>
                <th className="min-w-[120px] py-2 text-left pl-4">Company Name</th>
                <th className="min-w-[150px] py-2 text-left">Provider Name</th>
                <th className="min-w-[100px] py-2 text-center">Grouping Count</th>
                <th className="min-w-[100px] py-2 text-left">Location</th>
                <th className="min-w-[100px] py-2 text-left">
                  Status <span>⌵</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProviders.map((provider, i) => (
                <tr
                  key={i}
                  className={`${i % 2 === 0 ? "" : ""} hover:bg-gray-100 cursor-pointer`}
                >
                  <td className="pl-4 py-3">
                    <label className="inline-flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="providerSelect"
                        className="form-radio text-blue-600"
                      />
                      <span className="ml-2">
                        <Link href="/insurance/insuranceproviderdetails">
                          {provider.companyName}
                        </Link>
                      </span>
                    </label>
                  </td>
                  <td className="py-3">
                    <Link href="/insurance/insuranceproviderdetails">
                      {provider.providerName}
                    </Link>
                  </td>
                  <td className="py-3 text-center">{provider.groupingCount || "-"}</td>
                  <td className="py-3">{provider.location}</td>
                  <td className="py-3">
                    <select
                      className={`text-[11px] rounded-md px-2 py-1 cursor-pointer ${
                        provider.status === "Active"
                          ? "bg-gray-300 text-gray-600"
                          : "bg-gray-200 text-gray-500"
                      }`}
                      defaultValue={provider.status}
                      aria-label="Status"
                    >
                      <option>Active</option>
                      <option>In Active</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-gray-600">
          <div className="flex items-center space-x-1">
            <select
              className="border border-gray-300 rounded px-2 py-1 text-gray-700 cursor-pointer"
              aria-label="Items per page"
              defaultValue="13"
            >
              {[13, 25, 50, 100].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
            <span>Items per page</span>
          </div>
          <div className="flex space-x-2 items-center">
            <button className="text-gray-400" aria-label="Previous page">
              {"<"}
            </button>
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                className={`px-2 py-1 rounded ${
                  num === 1 ? "bg-gray-300 text-gray-800" : "hover:bg-gray-200"
                }`}
                aria-current={num === 1 ? "page" : undefined}
              >
                {num}
              </button>
            ))}
            <button className="text-gray-400" aria-label="Next page">
              {">"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
