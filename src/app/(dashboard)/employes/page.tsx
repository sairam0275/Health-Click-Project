"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiBell, FiSearch, FiFilter, FiDownload } from "react-icons/fi";

interface Employee {
  employeename: string;
  employeeID: number;
  designation: string;
  phone: number;
  branch: string;
  department: string;
  status: string;
}

export default function EmployeePage() {
  const [search, setSearch] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEmployee, setSelectedEmployee] = useState<number | null>(null);

  // Filters
  const [showFilters, setShowFilters] = useState(false);
  const [branchFilter, setBranchFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<string[]>([]);

  // Options
  const branches = ["Hyderabad", "Delhi", "Mumbai", "Bangalore", "Chennai"];
  const departments = [
    "Cardiology",
    "Orthopedics",
    "Pediatrics",
    "Radiology",
    "Surgery",
    "Nursing",
  ];
  const statuses = ["Active", "Inactive"];

  // Dummy employees
  const employees: Employee[] = [
    { employeename: "Dr. Alice", employeeID: 101, designation: "Cardiologist", phone: 9876543210, branch: "Hyderabad", department: "Cardiology", status: "Active" },
    { employeename: "Dr. Bob", employeeID: 102, designation: "Orthopedic Surgeon", phone: 9876543211, branch: "Delhi", department: "Orthopedics", status: "Active" },
    { employeename: "Nurse Charlie", employeeID: 103, designation: "Senior Nurse", phone: 9876543212, branch: "Mumbai", department: "Nursing", status: "Inactive" },
    { employeename: "Dr. David", employeeID: 104, designation: "Radiologist", phone: 9876543213, branch: "Bangalore", department: "Radiology", status: "Active" },
    { employeename: "Dr. Eve", employeeID: 105, designation: "Pediatrician", phone: 9876543214, branch: "Chennai", department: "Pediatrics", status: "Inactive" },
    { employeename: "Dr. Frank", employeeID: 106, designation: "General Surgeon", phone: 9876543215, branch: "Hyderabad", department: "Surgery", status: "Active" },
    { employeename: "Nurse Grace", employeeID: 107, designation: "Staff Nurse", phone: 9876543216, branch: "Delhi", department: "Nursing", status: "Active" },
    { employeename: "Dr. Hank", employeeID: 108, designation: "Cardiac Surgeon", phone: 9876543217, branch: "Mumbai", department: "Cardiology", status: "Inactive" },
  ];

  // Filter + search
  const filteredEmployees = employees.filter((e) => {
    return (
      e.employeename.toLowerCase().includes(search.toLowerCase()) &&
      (branchFilter ? e.branch === branchFilter : true) &&
      (departmentFilter ? e.department === departmentFilter : true) &&
      (statusFilter.length > 0 ? statusFilter.includes(e.status) : true)
    );
  });

  // Pagination
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const visibleEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className=" sm:p-6  min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-xl font-semibold">All Employees</h2>
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <FiBell className="text-gray-600 text-xl" />
          <div className="text-right">
            <p className="text-gray-700 font-medium">Welcome, Admin</p>
            <p className="text-sm text-gray-400">Fri, 29 Aug 2025</p>
          </div>
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-white shadow-md rounded-lg p-4 overflow-x-auto">
        {/* Top controls */}
        <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center mb-4 gap-4">
          <h2 className="text-md font-medium">Employee Details</h2>
          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-40 border rounded-lg pl-10 pr-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-3 py-2 border rounded-lg hover:bg-gray-100 text-sm"
            >
              <FiFilter /> Filter
            </button>
            <button className="flex items-center gap-2 px-3 py-2 border rounded-lg hover:bg-gray-100 text-sm">
              <FiDownload /> Download
            </button>
            <Link
              href="/employes/addnewemployes"
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-600 text-sm text-white"
            >
              + Add New Employee
            </Link>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="fixed inset-0 z-40 flex justify-end">
            {/* Background Blur */}
            <div
              onClick={() => setShowFilters(false)}
              className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            ></div>

            {/* Panel */}
            <div className="relative w-72 sm:w-80 max-w-sm h-full bg-white shadow-lg p-6 z-50 flex flex-col">
              <h2 className="text-lg font-semibold mb-4">Filters</h2>

              {/* Branch */}
              <div className="mb-4">
                <label className="block text-sm mb-1">Branch</label>
                <select
                  value={branchFilter}
                  onChange={(e) => setBranchFilter(e.target.value)}
                  className="border rounded px-3 py-2 w-full"
                >
                  <option value="">Select Branch</option>
                  {branches.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Department */}
              <div className="mb-4">
                <label className="block text-sm mb-1">Department</label>
                <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="border rounded px-3 py-2 w-full"
                >
                  <option value="">Select Department</option>
                  {departments.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div className="mb-4">
                <label className="block text-sm mb-2">Status</label>
                <div className="space-y-2">
                  {statuses.map((s) => (
                    <label key={s} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={statusFilter.includes(s)}
                        onChange={() => {
                          if (statusFilter.includes(s)) {
                            setStatusFilter(statusFilter.filter((st) => st !== s));
                          } else {
                            setStatusFilter([...statusFilter, s]);
                          }
                        }}
                        className="h-4 w-4"
                      />
                      {s}
                    </label>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-auto flex justify-between gap-3">
                <button
                  onClick={() => {
                    setBranchFilter("");
                    setDepartmentFilter("");
                    setStatusFilter([]);
                  }}
                  className="px-4 py-2 border rounded w-1/2"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="px-4 py-2 rounded bg-black text-white w-1/2"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="text-left text-gray-600 text-sm">
                <th className="p-3"></th>
                <th className="p-3">Employee Name</th>
                <th className="p-3">ID</th>
                <th className="p-3">Designation</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Branch</th>
                <th className="p-3">Department</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleEmployees.map((emp) => (
                <tr key={emp.employeeID} className="hover:bg-gray-50 transition text-sm">
                  <td className="p-3">
                    <button
                      onClick={() => setSelectedEmployee(emp.employeeID)}
                      className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        selectedEmployee === emp.employeeID
                          ? "bg-green-500 border-green-500"
                          : "border-gray-400"
                      }`}
                    >
                      {selectedEmployee === emp.employeeID && (
                        <span className="w-2.5 h-2.5 bg-white rounded-full"></span>
                      )}
                    </button>
                  </td>
                  <td className="p-3">
                    <Link href={`/employes/employedetails`}>{emp.employeename}</Link>
                  </td>
                  <td className="p-3">{emp.employeeID}</td>
                  <td className="p-3">{emp.designation}</td>
                  <td className="p-3">{emp.phone}</td>
                  <td className="p-3">{emp.branch}</td>
                  <td className="p-3">{emp.department}</td>
                  <td className="p-3">{emp.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-3">
          <div>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border rounded px-2 py-1 text-sm"
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
            </select>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-2 py-1 border rounded disabled:opacity-50"
            >
              {"<"}
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 border rounded ${
                  currentPage === i + 1 ? "bg-gray-200" : ""
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-2 py-1 border rounded disabled:opacity-50"
            >
              {">"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
