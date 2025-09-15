"use client";
import { useState } from "react";
import Image from "next/image";
import { FiBell } from "react-icons/fi";
import { X } from "lucide-react";

type Appointment = {
  patientName: string;
  opId: string;
  appointmentDate: string;
  visitReason: string;
  timeSlot: string;
};

const appointments: Appointment[] = [
  {
    patientName: "Ram",
    opId: "9348fj73",
    appointmentDate: "12 Aug 2022",
    visitReason: "Teeth Pain",
    timeSlot: "5.30 PM",
  },
  {
    patientName: "Rama",
    opId: "9348fj73",
    appointmentDate: "12 Aug 2022",
    visitReason: "Jaw Pain",
    timeSlot: "5.30 PM",
  },
  {
    patientName: "Roho",
    opId: "9348fj73",
    appointmentDate: "12 Aug 2022",
    visitReason: "Jaw Pain",
    timeSlot: "5.30 PM",
  },
  {
    patientName: "Suresh",
    opId: "8748fj73",
    appointmentDate: "14 Aug 2022",
    visitReason: "Checkup",
    timeSlot: "6.30 PM",
  },
  {
    patientName: "Mahesh",
    opId: "9948fj73",
    appointmentDate: "15 Aug 2022",
    visitReason: "Tooth Extraction",
    timeSlot: "4.30 PM",
  },
  {
    patientName: "Arun",
    opId: "4448fj73",
    appointmentDate: "18 Aug 2022",
    visitReason: "Jaw Alignment",
    timeSlot: "3.30 PM",
  },
  {
    patientName: "Vikram",
    opId: "9948fj73",
    appointmentDate: "20 Aug 2022",
    visitReason: "Cleaning",
    timeSlot: "2.00 PM",
  },
  {
    patientName: "Sanjay",
    opId: "6648fj73",
    appointmentDate: "22 Aug 2022",
    visitReason: "Cavity",
    timeSlot: "11.00 AM",
  },
];

const historyData = [
  {
    date: "April 10, 3:47 PM",
    text: "By Super Admin - Restructure",
    details:
      "Branch: X, Middle Section, Department: OPD → New Sub department added (Ortho Specialty).",
  },
  {
    date: "April 10, 3:47 PM",
    text: "By Super Admin - Restructure",
    details: "Doctor reassigned from Pediatrics to Orthodontics Department.",
  },
  {
    date: "April 10, 3:47 PM",
    text: "By Super Admin - Restructure",
    details: "Shift updated from Evening to Morning.",
  },
];

const EmployeeDetails: React.FC = () => {
  const [active, setActive] = useState(true);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [proofFile, setProofFile] = useState<string | null>(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [showHistory, setShowHistory] = useState(false);

  const totalPages = Math.ceil(appointments.length / itemsPerPage);

  const paginatedAppointments = appointments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen  font-sans text-gray-700">
      {/* Top Nav */}
       <header className="mb-6 flex flex-col sm:flex-row justify-between items-center">
              <div>
                <h2 className="font-semibold text-gray-800 text-lg">Employee Details</h2>
                <nav className="text-gray-400 text-sm mt-1">
                  All Employes &gt; <span className="text-gray-600">Employe Details Details</span>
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

      {/* Main Content */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left Info */}
          <div className="flex-shrink-0">
            {/* Profile picture */}
            <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center text-gray-500 text-lg select-none">
              {profileImage ? (
                <Image
                  src={profileImage}
                  alt="Profile"
                  className="w-20 h-20 object-cover rounded-full"
                />
              ) : (
                <>No Image</>
              )}
            </div>
          </div>

          {/* Info and buttons */}
          <div className="flex-1">
            <div className="flex flex-wrap justify-between items-center">
              <div className="text-lg font-semibold mb-1">
                Ramesh Babu{" "}
                <span className="text-gray-500 font-normal"> &gt; Male</span>
                <div className="text-sm text-gray-500 mb-1">
                  Madhapur Hyderabad
                </div>
                <div className="text-xs text-gray-400 mb-1">
                  Created 07-11-21
                </div>
              </div>

              <div className="flex gap-2 mt-2 ">
                <span className="px-3 py-1 text-xs bg-blue-200 text-blue-800 rounded-full flex items-center">
                  Doctor
                </span>
                <span className="px-3 py-1 text-xs bg-green-200 text-green-800 rounded-full flex items-center">
                  Morning Shift
                </span>
                <button
                  onClick={() => setShowHistory(true)}
                  className="px-4 py-1 bg-blue-600 text-white text-xs rounded cursor-pointer"
                >
                  View History
                </button>

                <button
  className="
    w-full sm:w-32 lg:w-[150px] 
    px-4 py-2 
    border border-blue-400 
    text-blue-600 text-sm 
    rounded-md 
    hover:bg-blue-50 
    transition
  "
>
  Edit
</button>

              </div>
            </div>

            <div className="flex justify-end items-center gap-3 mt-2">
              <span className="text-sm text-gray-600">Active</span>
              <label
                htmlFor="toggleActive"
                className="relative inline-flex items-center cursor-pointer"
              >
                <input
                  type="checkbox"
                  id="toggleActive"
                  className="sr-only peer"
                  checked={active}
                  onChange={() => setActive(!active)}
                />
                <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 transition-all"></div>
                <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow transform peer-checked:translate-x-5 transition-all"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 text-sm text-gray-600">
          {/* Left Col */}
          <div className="space-y-2">
            <p>
              <span className="font-semibold text-gray-700">Mail Address </span>
              : aman.Joshi@gmail.com
            </p>
            <p>
              <span className="font-semibold text-gray-700">Phone Number </span>
              : +91 8765435679
            </p>
            <p>
              <span className="font-semibold text-gray-700">Department </span>:
              Dental
            </p>
            <p>
              <span className="font-semibold text-gray-700">
                Specialization{" "}
              </span>
              : Orthodontics
            </p>
          </div>

          {/* Middle Col */}
          <div className="space-y-2">
            <p>
              <span className="font-semibold text-gray-700">
                Years of Experience{" "}
              </span>
              : 5
            </p>
            <p>
              <span className="font-semibold text-gray-700">
                Qualification{" "}
              </span>
              : MBBS, MD
            </p>
            <p>
              <span className="font-semibold text-gray-700">Availability </span>
              : Weekdays
            </p>
            <p>
              <span className="font-semibold text-gray-700">
                Consultation Fee{" "}
              </span>
              : 500/-
            </p>
          </div>

          {/* Right Col */}
          <div className="space-y-2">
            <p>
              <span className="font-semibold text-gray-700">Employee Id </span>:
              51885GT
            </p>
            <p>
              <span className="font-semibold text-gray-700">
                Registration Number{" "}
              </span>
              : Hos865255IT
            </p>
            <p>
              <span className="font-semibold text-gray-700">Proof Given </span>:
              Aadhar card
            </p>
            <p>
              <span className="font-semibold text-gray-700">Proof File </span>:{" "}
              {proofFile ? (
                <a
                  href={proofFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline text-xs"
                >
                  View
                </a>
              ) : (
                "N/A"
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="font-semibold mb-4">All Appointments</h2>
        <div className="text-xs text-gray-500 mb-3 flex justify-between items-center">
          <span>Patients Total - {appointments.length}</span>
          <input
            type="search"
            placeholder="Search"
            className="border border-gray-300 rounded px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-700">
            <thead className=" text-gray-600">
              <tr>
                <th className="px-4 py-2">Patients Name</th>
                <th className="px-4 py-2">OP ID</th>
                <th className="px-4 py-2">Appointment Date</th>
                <th className="px-4 py-2">Visit Reason</th>
                <th className="px-4 py-2">Time Slot</th>
              </tr>
            </thead>
            <tbody>
              {paginatedAppointments.map((appt, i) => (
                <tr
                  key={i}
                  className={
                    i % 2 === 0 ? "hover:bg-gray-200" : "hover:bg-gray-200"
                  }
                >
                  <td className="px-4 py-2">{appt.patientName}</td>
                  <td className="px-4 py-2 flex items-center gap-1">
                    {appt.opId}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3 w-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 16h-1v-4h-1m1-4h.01M12 18h.01"
                      />
                    </svg>
                  </td>
                  <td className="px-4 py-2">{appt.appointmentDate}</td>
                  <td className="px-4 py-2">{appt.visitReason}</td>
                  <td className="px-4 py-2">{appt.timeSlot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination info */}
        <div className="mt-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-2">
          <div>
            <select
              className="border border-gray-300 px-2 py-1 rounded"
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="13">13</option>
              <option value="20">20</option>
            </select>{" "}
            Items per page
          </div>
          <div className="flex gap-2 items-center">
            <button
              className="px-2 py-1 border rounded disabled:opacity-50"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              &lt;
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-2 py-1 border rounded ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              className="px-2 py-1 border rounded disabled:opacity-50"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              &gt;
            </button>
          </div>
        </div>
      </section>

      {showHistory && (
        <div className="fixed inset-0 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-[600px] max-h-[80vh] overflow-y-auto relative p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">History</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Timeline */}
            <div className="relative pl-6">
              {historyData.map((h, i) => (
                <div key={i} className="relative mb-8">
                  {/* Timeline line */}
                  {i !== historyData.length - 1 && (
                    <div className="absolute left-[6px] top-5 w-[2px] h-full bg-gray-300"></div>
                  )}

                  {/* Dot */}
                  <div
                    className={`absolute left-0 top-1.5 w-3 h-3 rounded-full ${
                      i === 0 ? "bg-blue-600" : "bg-gray-400"
                    }`}
                  ></div>

                  {/* Content */}
                  <div className="ml-6">
                    <p className="text-sm font-medium text-gray-700">
                      {h.date}
                    </p>
                    <p className="text-xs text-gray-500">{h.text}</p>
                    <div className="border border-gray-200 rounded-md p-3 mt-2 text-xs text-gray-600 bg-gray-50">
                      {h.details}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeDetails;
