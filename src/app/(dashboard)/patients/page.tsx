"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiBell,
  FiSearch,
  FiFilter,
  FiDownload,
  FiCheck,
  FiX,
} from "react-icons/fi";

interface Patient {
  patientname: string;
  OPID: number;
  consultingDoctor: string;
  phonenumber: number;
  Department: string;
  status: string;
}

export default function Page() {
  const [search, setSearch] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPatient, setSelectedPatient] = useState<number | null>(null);

  const [showFilters, setShowFilters] = useState(false);
  const [branch, setBranch] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");

  const patients: Patient[] = [
    {
      patientname: "Stark",
      OPID: 9380,
      consultingDoctor: "Dr. Sidhu",
      phonenumber: 9392071046,
      Department: "Dental",
      status: "Active",
    },
    {
      patientname: "Bruce",
      OPID: 8291,
      consultingDoctor: "Dr. Albert",
      phonenumber: 9876543210,
      Department: "Cardiology",
      status: "Inactive",
    },
    {
      patientname: "Natasha",
      OPID: 1022,
      consultingDoctor: "Dr. Ramesh",
      phonenumber: 9988776655,
      Department: "Neurology",
      status: "Active",
    },
    {
      patientname: "Steve",
      OPID: 4521,
      consultingDoctor: "Dr. Anita",
      phonenumber: 9012345678,
      Department: "Orthopedic",
      status: "Inactive",
    },
    {
      patientname: "Clint",
      OPID: 6672,
      consultingDoctor: "Dr. Arjun",
      phonenumber: 9123456780,
      Department: "ENT",
      status: "Active",
    },
    {
      patientname: "Peter",
      OPID: 5544,
      consultingDoctor: "Dr. Jacob",
      phonenumber: 9345678901,
      Department: "General",
      status: "Active",
    },
    {
      patientname: "Tony",
      OPID: 9901,
      consultingDoctor: "Dr. Vijay",
      phonenumber: 9456123789,
      Department: "Oncology",
      status: "Inactive",
    },
    {
      patientname: "Wanda",
      OPID: 2234,
      consultingDoctor: "Dr. Sneha",
      phonenumber: 9567890123,
      Department: "Gynecology",
      status: "Active",
    },
    {
      patientname: "Vision",
      OPID: 3345,
      consultingDoctor: "Dr. Kiran",
      phonenumber: 9678901234,
      Department: "Urology",
      status: "Active",
    },
    {
      patientname: "Thor",
      OPID: 4456,
      consultingDoctor: "Dr. Meera",
      phonenumber: 9789012345,
      Department: "Endocrinology",
      status: "Inactive",
    },
    {
      patientname: "Loki",
      OPID: 5567,
      consultingDoctor: "Dr. Harish",
      phonenumber: 9890123456,
      Department: "Psychiatry",
      status: "Active",
    },
  ];

  const filteredPatients = patients.filter((p) => {
    return (
      p.patientname.toLowerCase().includes(search.toLowerCase()) &&
      (branch ? p.Department === branch : true) &&
      (department ? p.Department === department : true) &&
      (status ? p.status === status : true)
    );
  });

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const visiblePatients = filteredPatients.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const branches = ["Hyderabad", "Delhi", "Mumbai", "Bangalore", "Chennai"];
  const departments = [
    "Dental",
    "Cardiology",
    "Neurology",
    "Orthopedic",
    "ENT",
    "General",
    "Oncology",
    "Gynecology",
    "Urology",
    "Endocrinology",
    "Psychiatry",
  ];

  return (
    <div className=" md:p-6  min-h-screen relative">
      {/* ✅ Always visible Navbar */}
      <header className="w-full rounded-lg px-6 py-3 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sticky top-0 z-40">
        <h2 className="text-xl font-medium">All Patients</h2>
        <div className="flex items-center gap-4">
          <FiBell className="text-gray-600 text-xl" />
          <div className="text-left md:text-right">
            <p className="text-gray-700 font-medium">Welcome, Admin</p>
            <p className="text-sm text-gray-400">Wed, 03 May 2025</p>
          </div>
        </div>
      </header>

      {/* Blur background when filter modal open */}
      <div className={showFilters ? "blur-sm pointer-events-none" : ""}>
        {/* Patient Table Section */}
        <div className="bg-white  rounded-lg p-4">
          {/* Heading row */}
          <div className="flex flex-wrap justify-between items-center mb-4 gap-4">
            <h2 className="text-md font-medium flex items-center gap-2">
              Patient Details
            </h2>
            <h2 className="text-md font-medium flex items-center gap-2">
              (Total: {patients.length})
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-40 md:w-60 border rounded-lg pl-10 pr-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <button
                onClick={() => setShowFilters(true)}
                className="flex items-center gap-2 px-3 py-2 border rounded-lg hover:bg-gray-100 text-sm"
              >
                <FiFilter /> Filter
              </button>
              <button className="flex items-center gap-2 px-3 py-2 border rounded-lg hover:bg-gray-100 text-sm">
                <FiDownload /> Download
              </button>
            </div>
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="text-left text-gray-600 text-sm">
                  <th className="p-3"></th>
                  <th className="p-3">Patient Name</th>
                  <th className="p-3">OP/IP ID</th>
                  <th className="p-3">Consulting Doctor</th>
                  <th className="p-3">Phone Number</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {visiblePatients.map((patient) => (
                  <tr
                    key={patient.OPID}
                    className="hover:bg-gray-50 transition text-sm"
                  >
                    <td className="p-3">
                      <button
                        onClick={() => setSelectedPatient(patient.OPID)}
                        className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                          selectedPatient === patient.OPID
                            ? "bg-green-500 border-green-500"
                            : "border-gray-400"
                        }`}
                      >
                        {selectedPatient === patient.OPID && (
                          <span className="w-2.5 h-2.5 bg-white rounded-full"></span>
                        )}
                      </button>
                    </td>
                    <td className="p-3">
                      <Link href={`/patients/patientdetails`}>
                        {patient.patientname}
                      </Link>
                    </td>
                    <td className="p-3">{patient.OPID}</td>
                    <td className="p-3">{patient.consultingDoctor}</td>
                    <td className="p-3">{patient.phonenumber}</td>
                    <td className="p-3">{patient.Department}</td>
                    <td className="p-3">{patient.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-4 gap-4">
            {/* Items per page */}
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 transition"
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
            </select>

            {/* Pagination buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1 border rounded-md shadow-sm hover:bg-gray-100 disabled:opacity-50 transition"
              >
                {"<"}
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 border rounded-md shadow-sm transition hover:bg-gray-100 ${
                    currentPage === i + 1 ? "bg-gray-200" : ""
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                className="px-3 py-1 border rounded-md shadow-sm hover:bg-gray-100 disabled:opacity-50 transition"
              >
                {">"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      {showFilters && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-opacity-30 backdrop-blur-sm"
            onClick={() => setShowFilters(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-white shadow-2xl rounded-2xl w-[90%] max-w-md h-[70vh] p-6 flex flex-col gap-6 z-50">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              onClick={() => setShowFilters(false)}
            >
              <FiX size={20} />
            </button>

            <h2 className="text-lg font-semibold">Filter Patients</h2>

            <div className="flex flex-col gap-4 overflow-y-auto">
              <div className="flex flex-col gap-2">
                <label className="text-sm">Branch</label>
                <select
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="border rounded px-3 py-2"
                >
                  <option value="">Select Branch</option>
                  {branches.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm">Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="border rounded px-3 py-2"
                >
                  <option value="">Select Department</option>
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm">Status</label>
                <div className="flex gap-2 flex-wrap">
                  {["Active", "Inactive"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStatus(s)}
                      className={`flex items-center gap-1 px-3 py-1 rounded-full border ${
                        status === s
                          ? "bg-green-500 border-green-500 text-white"
                          : "border-gray-400"
                      }`}
                    >
                      {status === s && <FiCheck className="text-white" />}
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-end mt-auto">
              <button
                onClick={() => {
                  setBranch("");
                  setDepartment("");
                  setStatus("");
                }}
                className="px-4 py-2 border rounded bg-gray-200 text-sm"
              >
                Reset
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="px-4 py-2 border rounded bg-black text-white text-sm"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
