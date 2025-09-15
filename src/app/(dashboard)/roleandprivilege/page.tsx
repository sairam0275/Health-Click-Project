// app/role-and-privilege/page.tsx
"use client";

import React, { useState } from "react";
import { FiBell } from "react-icons/fi";

type RoleRow = {
  rolename: string;
  description: string;
  usercount: number;
  createddate: string;
  status: "Active" | "In Active";
};

const ROWS: RoleRow[] = [
  {
    rolename: "Doctor",
    description: "Medical professional with patient access access",
    usercount: 12,
    createddate: "12-02-2023",
    status: "Active",
  },
  {
    rolename: "Pharmacy",
    description: "Medical professional with patient access access",
    usercount: 12,
    createddate: "12-02-2023",
    status: "Active",
  },
  {
    rolename: "Front Desk",
    description: "Medical professional with patient access access",
    usercount: 12,
    createddate: "12-02-2023",
    status: "Active",
  },
  {
    rolename: "Accountant",
    description: "Medical professional with patient access access",
    usercount: 12,
    createddate: "12-02-2023",
    status: "Active",
  },
  {
    rolename: "Lab Technician",
    description: "Medical professional with patient access access",
    usercount: 12,
    createddate: "12-02-2023",
    status: "Active",
  },
];

export default function RoleAndPrivilegePage() {
  const [activeTab, setActiveTab] = useState<"all" | "mapping" | "assign">(
    "all"
  );

  return (
    <div className="min-h-screen bg-[#f3f5f8]">
      <div>
        <div className="max-w-[1180px] mx-auto py-8">
          {/* Breadcrumb */}
          <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="font-semibold text-gray-800 text-lg">
                Role and Privilege
              </h2>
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
          {/* Stats card */}
          <div className="mb-6">
            <div className="bg-white rounded-lg border border-gray-100 p-4 inline-flex items-center gap-8 shadow-[0_8px_30px_rgba(18,20,25,0.04)] min-w-[360px]">
              <div>
                <div className="text-sm text-gray-500">Role Management</div>
                <div className="mt-3 flex items-center gap-6">
                  {/* Total Roles */}
                  <div className="flex flex-col items-start">
                    <div className="w-4 h-4 bg-blue-300 mb-2"></div>
                    <div className="text-[18px] font-semibold text-[#111827]">
                      82
                    </div>
                    <div className="text-xs text-gray-500">Total Roles</div>
                  </div>

                  {/* Active Users */}
                  <div className="flex flex-col items-start">
                    <div className="w-4 h-4 bg-green-300 mb-2"></div>
                    <div className="text-[18px] font-semibold text-[#111827]">
                      52
                    </div>
                    <div className="text-xs text-gray-500">Active Users</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-4">
            <div className="flex items-center gap-6 text-sm border-b border-gray-200">
              <button
                className={`pb-2 ${
                  activeTab === "all"
                    ? "text-gray-600 border-b-2 border-blue-600"
                    : "text-gray-500"
                }`}
                onClick={() => setActiveTab("all")}
              >
                All Roles
              </button>
              <button
                className={`pb-2 ${
                  activeTab === "mapping"
                    ? "text-gray-600 border-b-2 border-blue-600"
                    : "text-gray-500"
                }`}
                onClick={() => setActiveTab("mapping")}
              >
                Role Privilege Mapping
              </button>
              <button
                className={`pb-2 ${
                  activeTab === "assign"
                    ? "text-gray-600 border-b-2 border-blue-600"
                    : "text-gray-500"
                }`}
                onClick={() => setActiveTab("assign")}
              >
                Assign Role to User
              </button>
            </div>
          </div>

          {/* Tab content */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-[0_8px_30px_rgba(18,20,25,0.04)] overflow-hidden">
            {activeTab === "all" && (
              <>
                {/* Table header */}
                <div className="px-6 py-4 border-b border-gray-100 flex items-center">
                  <div className="text-sm text-[#374151] font-medium">
                    All Roles
                  </div>
                  <div className="ml-auto flex items-center gap-3">
                    <input
                      type="text"
                      placeholder="Search"
                      className="w-[360px] text-sm px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none"
                    />
                    <button className="text-sm px-3 py-2 border border-gray-200 rounded-md bg-white">
                      Filter
                    </button>
                    <button className="text-sm px-3 py-2 border border-gray-200 rounded-md bg-white">
                      Download
                    </button>
                    <button className="text-sm px-3 py-2 bg-[#0b73ff] text-white rounded-md">
                      View History
                    </button>
                  </div>
                </div>

                {/* Table */}
                <div className="px-6 py-2">
                  <div className="overflow-auto">
                    <table className="w-full text-sm text-left text-[#374151] border-collapse">
                      <thead className="text-xs text-gray-600 uppercase tracking-wider">
                        <tr>
                          <th className="px-4 py-3 w-[20%]">Role Name</th>
                          <th className="px-4 py-3 w-[30%]">Description</th>
                          <th className="px-4 py-3 w-[15%]">User Count</th>
                          <th className="px-4 py-3 w-[20%]">Created Date</th>
                          <th className="px-4 py-3 w-[15%]">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {ROWS.map((r, idx) => (
                          <tr key={idx} className="hover:bg-gray-50">
                            <td className="px-4 py-3 w-[20%] text-gray-600">
                              {r.rolename}
                            </td>
                            <td className="px-4 py-3 w-[30%] text-gray-600">
                              {r.description}
                            </td>
                            <td className="px-4 py-3 w-[15%] text-gray-600 text-center">
                              {r.usercount}
                            </td>
                            <td className="px-4 py-3 w-[20%] text-gray-500">
                              {r.createddate}
                            </td>
                            <td className="px-4 py-3 w-[15%]">
                              <div className="inline-flex items-center gap-2">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs ${
                                    r.status === "Active"
                                      ? "bg-gray-100 text-gray-700"
                                      : "bg-gray-100 text-gray-600"
                                  }`}
                                >
                                  {r.status}
                                </span>
                                <span className="text-xs text-gray-400">▾</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Pagination */}
                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-3">
                    <select className="text-sm border border-gray-200 rounded-md px-2 py-1">
                      <option>13</option>
                      <option>25</option>
                      <option>50</option>
                    </select>
                    <span>Items per page</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="px-2 py-1 border border-gray-200 rounded-md text-sm">
                      {`<`}
                    </button>
                    <div className="text-sm text-gray-400 px-2">1</div>
                    <button className="px-2 py-1 border border-gray-200 rounded-md text-sm">
                      {`>`}
                    </button>
                  </div>
                </div>
              </>
            )}

          {activeTab === "mapping" && (
  <div className="p-6 text-sm text-gray-700">
    {/* Heading */}
    <div className="mb-2">
      <h2 className="text-base font-medium text-[#111827]">Role Privilege Mapping</h2>
      <p className="mt-1 text-xs text-gray-500">Configure access privileges for the selected role</p>
    </div>

    {/* Role selection */}
    <div className="mb-6">
      <label className="block text-xs text-gray-500 mb-2">Role Selection</label>
      <select
        defaultValue="Doctors"
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none"
      >
        <option>Choose a Role</option>
        <option>Doctors</option>
        <option>Pharmacy</option>
        <option>Front Desk</option>
        <option>Accountant</option>
        <option>Lab Technician</option>
      </select>
    </div>

    {/* Module title */}
    <div className="mb-4">
      <div className="text-sm font-medium text-[#111827]">Doctors</div>
      <div className="text-xs text-gray-500 mt-1">Module Privileges</div>
    </div>

    {/* Privilege table */}
    <div className="bg-white border border-gray-100 rounded-md overflow-hidden shadow-[0_6px_20px_rgba(18,20,25,0.02)]">
      <div className="overflow-auto">
        <table className="w-full text-sm text-left text-[#374151] border-collapse">
          <thead className="bg-white text-xs text-gray-600">
             
            <tr>

              <th className="px-6 py-3 w-[46%]">Patient Details</th>
              <th className="px-4 py-3 text-center w-[11%]">Create</th>
              <th className="px-4 py-3 text-center w-[11%]">View</th>
              <th className="px-4 py-3 text-center w-[11%]">Edit</th>
              <th className="px-4 py-3 text-center w-[11%]">Upload</th>
              <th className="px-4 py-3 text-center w-[10%]">Download</th>
            </tr>
          </thead>

          <tbody className="text-sm divide-y divide-gray-100">
            {/* Patient Details (section header row) */}
            {/* <tr>
             
              <td className="px-4 py-4 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-4 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-4 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-4 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-4 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
            </tr> */}

            {/* OP Patients (indented) */}
            <tr>
              <td className="px-6 py-3 pl-12 text-gray-600">OP Patients</td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
            </tr>

            {/* IP Patients */}
            <tr>
              <td className="px-6 py-3 pl-12 text-gray-600">IP Patients</td>
              <td className="px-4 py-3 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
            </tr>

            {/* Registration */}
            <tr>
              <td className="px-6 py-3 pl-12 text-gray-600">Registration</td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
            </tr>

            {/* small spacer row */}
            <tr><td colSpan={6} className="py-2" /></tr>

            {/* Billing Management */}
            
            <tr className="bg-white text-xs text-gray-600">

              <th className="px-6 py-3 w-[46%]">Billing Management</th>
              <th className="px-4 py-3 text-center w-[11%]">Create</th>
              <th className="px-4 py-3 text-center w-[11%]">View</th>
              <th className="px-4 py-3 text-center w-[11%]">Edit</th>
              <th className="px-4 py-3 text-center w-[11%]">Upload</th>
              <th className="px-4 py-3 text-center w-[10%]">Download</th>
            </tr>
            

            {/* Billing subrows */}
            {/* Invoice generation */}
            <tr>
              <td className="px-6 py-3 pl-12 text-gray-600">Invoice Generation</td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
            </tr>
            {/* payment processing */}

            <tr>
              <td className="px-6 py-3 pl-12 text-gray-600">Payment Processing</td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
            </tr>
            {/* Insurance Claim */}
             <tr>
              <td className="px-6 py-3 pl-12 text-gray-600">Insurance Claim</td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
            </tr>

            {/* Lab Reports */}
            <tr className="bg-white text-xs text-gray-600">

              <th className="px-6 py-3 w-[46%]">Lab Reports</th>
              <th className="px-4 py-3 text-center w-[11%]">Create</th>
              <th className="px-4 py-3 text-center w-[11%]">View</th>
              <th className="px-4 py-3 text-center w-[11%]">Edit</th>
              <th className="px-4 py-3 text-center w-[11%]">Upload</th>
              <th className="px-4 py-3 text-center w-[10%]">Download</th>
            </tr>

            <tr>
              <td className="px-6 py-3 pl-12 text-gray-600">Result Entry</td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
            </tr>
             <tr>
              <td className="px-6 py-3 pl-12 text-gray-600">Result Entry</td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
            </tr>
             <tr>
              <td className="px-6 py-3 pl-12 text-gray-600">Result Entry</td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
            </tr>

            {/* Medicines */}
            <tr className="bg-white text-xs text-gray-600">

              <th className="px-6 py-3 w-[46%]">Medicines</th>
              <th className="px-4 py-3 text-center w-[11%]">Create</th>
              <th className="px-4 py-3 text-center w-[11%]">View</th>
              <th className="px-4 py-3 text-center w-[11%]">Edit</th>
              
            </tr>

            <tr>
              <td className="px-6 py-3 pl-12 text-gray-600">Apply</td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input defaultChecked type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              <td className="px-4 py-3 text-center">
                <input type="checkbox" className="w-4 h-4 border border-gray-300 bg-white checked:bg-[#111827] checked:border-[#111827] focus:outline-none" />
              </td>
              
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    {/* Footer actions */}
    <div className="mt-6 flex items-center justify-end gap-3">
      <button className="px-4 py-2 border border-gray-300 rounded-md text-sm text-gray-600">Clear All</button>
      <button className="px-4 py-2 bg-[#0b73ff] text-white rounded-md text-sm">Save</button>
    </div>
  </div>
)}


            {activeTab === "assign" && (
  <div className="p-6 text-sm text-gray-700">
    {/* Title */}
    <div className="mb-4">
      <h2 className="text-base font-medium text-[#111827]">Role Wise Privilege Report</h2>
    </div>

    {/* Top actions */}
    {/* Top actions */}
<div className="flex items-center justify-between mb-4">
  {/* Search on the left */}
  <div className="w-1/3">
    <input
      type="text"
      placeholder="Search"
      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none"
    />
  </div>

  {/* Action buttons on the right */}
  <div className="flex items-center space-x-2">
    <button className="px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-600 bg-white hover:bg-gray-50">
      Filter
    </button>
    <button className="px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-600 bg-white hover:bg-gray-50">
      Download
    </button>
    <button className="px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-600 bg-white hover:bg-gray-50">
      View History
    </button>
    <button className="px-3 py-2 bg-[#0b73ff] text-white rounded-md text-sm hover:bg-blue-600">
      Add New Role
    </button>
  </div>
</div>


    {/* Assign Role form */}
   <div className="bg-white border border-gray-100 rounded-md shadow-[0_6px_20px_rgba(18,20,25,0.02)] p-6 mb-6">
  {/* Row 1: compact selects (5 items) */}
  <h1 className="font-semibold text-lg mb-5">Assign Role</h1>
  <div className="grid grid-cols-12 gap-4 mb-4">
    <div className="col-span-12 sm:col-span-2">
      <label className="block text-xs text-gray-500 mb-1">User Name</label>
      <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white">
        <option>Ramesh Babu</option>
        <option>Kumar</option>
        <option>Mani</option>
      </select>
    </div>

    <div className="col-span-12 sm:col-span-2">
      <label className="block text-xs text-gray-500 mb-1">Role</label>
      <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white">
        <option>Ramesh Babu</option>
        <option>Doctor</option>
        <option>Pharmacist</option>
      </select>
    </div>

    <div className="col-span-12 sm:col-span-2">
      <label className="block text-xs text-gray-500 mb-1">Department</label>
      <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white">
        <option>Sita Devi</option>
        <option>Cardiology</option>
        <option>Billing</option>
      </select>
    </div>

    <div className="col-span-12 sm:col-span-2">
      <label className="block text-xs text-gray-500 mb-1">From Date</label>
      <input
        type="date"
        defaultValue="2025-05-15"
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
      />
    </div>

    <div className="col-span-12 sm:col-span-2">
      <label className="block text-xs text-gray-500 mb-1">To Date</label>
      <input
        type="date"
        defaultValue="2025-05-15"
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
      />
    </div>

    {/* small empty spacer column so selects are centered like the screenshot */}
    <div className="hidden sm:block sm:col-span-2" />
  </div>

  {/* Row 2: Remarks (spans majority) + Assign Role button on right */}
  <div className="grid grid-cols-12 gap-4 items-center">
    <div className="col-span-12 sm:col-span-10">
      <label className="block text-xs text-gray-500 mb-1">Remarks</label>
      <input
        type="text"
        defaultValue="15/05/2025"
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
        placeholder="Add remarks"
      />
    </div>

    <div className="col-span-12 sm:col-span-2 flex sm:justify-end ">
      <button className="flex justify-end px-4 py-2 bg-[#0b73ff] text-white rounded-md text-sm self-end">
        Assign Role
      </button>
    </div>
    
  </div>
</div>

    {/* Created Role Table */}
     <h1 className="font-semibold text-lg gap-5">Created Role</h1>
    <div className="bg-white border border-gray-100 rounded-md shadow-[0_6px_20px_rgba(18,20,25,0.02)] overflow-hidden">
       
      <table className="w-full text-sm text-left text-[#374151] border-collapse">
        <thead className=" text-md text-gray-500">
          <tr>
            <th className="px-6 py-3">Role Assigned</th>
            <th className="px-6 py-3">Given Role</th>
            <th className="px-6 py-3">From Date</th>
            <th className="px-6 py-3">To Date</th>
            <th className="px-6 py-3">Remarks</th>
            <th className="px-6 py-3">Assigned By</th>
            <th className="px-6 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {[
            { user: "Kumar", role: "Billing", by: "Babu" },
            { user: "Mani", role: "Billing", by: "Babu" },
            { user: "Kumar", role: "Billing", by: "Babu" },
            { user: "Kumar", role: "Billing", by: "Babu" },
            { user: "Kumar", role: "Billing", by: "Babu" },
          ].map((row, idx) => (
            <tr key={idx} className="text-sm">
              <td className="px-6 py-3">{row.user}</td>
              <td className="px-6 py-3">{row.role}</td>
              <td className="px-6 py-3">15/05/2025</td>
              <td className="px-6 py-3">15/05/2025</td>
              <td className="px-6 py-3 text-gray-600">
                Roy Ñhancy NunezÑhancy NunezÑichards
              </td>
              <td className="px-6 py-3">{row.by}</td>
              <td className="px-6 py-3">
                <select className="border border-gray-300 rounded-md px-2 py-1 text-sm bg-white">
                  <option>Active</option>
                  <option>In Active</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}

          </div>

          <div className="h-8" />
        </div>
      </div>
    </div>
  );
}
