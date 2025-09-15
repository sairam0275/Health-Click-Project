"use client";
import React, { useState } from "react";
import Image from "next/image";
import { FiBell } from "react-icons/fi";

const reportsData = [
  {
    id: 1,
    title: "Blood Test",
    date: "14-11-2025",
    image: "/images/report1.png",
  },
  {
    id: 2,
    title: "Thyroid Test",
    date: "14-11-2025",
    image: "/images/report1.png",
  },
];

const prescriptionsData = [
  {
    id: 1,
    title: "Discharge Summary",
    date: "14-11-2025",
    image: "/images/report1.png",
  },
  {
    id: 2,
    title: "General Prescription",
    date: "14-11-2025",
    image: "/images/report1.png",
  },
];

const billData = [
  { id: 1, title: "Bill", date: "14-11-2025", image: "/images/report1.png" },
  { id: 2, title: "Bill", date: "14-11-2025", image: "/images/report1.png" },
];

const treatmentPlans = [
  {
    title: "Treatment Plan",
    date: "14-11-2025",
    status: "Scheduled",
    highlight: "Surgery Required",
    description:
      "Fact that a reader will be distracted by the readable content of a page when looking at its layout...",
  },
  {
    title: "Treatment Plan",
    date: "14-11-2025",
    status: "Completed",
    highlight: null,
    description:
      "It is a long established fact that a reader will be distracted by the readable content of a page...",
  },
];

const dischargeNote = `It is a long established fact that a reader will be distracted by the readable
content of a page when looking at its layout. It is a long established fact that a reader will be distracted by the readable content...`;

const PatientDetails: React.FC = () => {
  const [activeTab, setActiveTab] = useState(1);
  const [appointmentOn, setAppointmentOn] = useState(true);

  const tabs = [
    "Details",
    "Reports",
    "Prescriptions",
    "Treatment Plan",
    "Bed Management",
    "Discharge Summary",
    "Accounts & Billing",
  ];

  const PatientInfoCard = () => (
    <div className="bg-white rounded-md shadow p-4 md:p-6 mb-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
      {/* Avatar & info */}
      <div className="flex items-center gap-4 w-full lg:w-auto">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-300"></div>
        <div>
          <h2 className="font-semibold text-lg md:text-xl text-gray-900">
            Ramesh Babu{" "}
            <span className="text-gray-600 font-normal">~ Male</span>
          </h2>
          <p className="text-gray-500 text-xs md:text-sm">DOB: 07-11-2002</p>
          <p className="text-gray-500 text-xs md:text-sm">Age: 41</p>
        </div>
      </div>

      {/* Status + toggle + buttons */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 w-full lg:w-auto">
        {/* Status */}
        <span
          className={`px-3 py-1 rounded text-sm font-medium ${
            appointmentOn
              ? "bg-blue-100 text-blue-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {appointmentOn ? "Active" : "Inactive"}
        </span>

        {/* Toggle */}
        <div className="flex items-center gap-2">
          <span className="text-sm">{appointmentOn ? "On" : "Off"}</span>
          <label
            htmlFor="toggle-appointments"
            className="relative cursor-pointer"
          >
            <input
              type="checkbox"
              id="toggle-appointments"
              checked={appointmentOn}
              onChange={() => setAppointmentOn(!appointmentOn)}
              className="sr-only peer"
            />
            <div className="w-14 h-7 bg-gray-200 rounded-full peer-checked:bg-blue-600 transition-all"></div>
            <div className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow transform transition peer-checked:translate-x-7"></div>
          </label>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2">
          <button className="bg-blue-600 text-white text-sm rounded-md px-4 py-2 hover:bg-blue-700 transition">
            View Appointments
          </button>
          <button className="border border-blue-600 text-blue-600 text-sm rounded-md px-4 py-2 hover:bg-blue-50 transition">
            Edit
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className=" min-h-screen md:p-6 text-gray-800 text-base">
      {/* Header */}
      <header className="mb-6 md:mb-8">
        <h1 className="font-semibold text-lg md:text-xl text-gray-600 mb-2">
          Patient Details
        </h1>
        <div className="flex flex-col md:flex-row md:justify-between gap-2 md:gap-0">
          <div className="text-sm text-gray-500 flex items-center flex-wrap gap-2">
            <span>All Patients</span> <span>&gt;</span>{" "}
            <span>Patient Details</span>
          </div>
          <div className="flex items-center gap-4">
            <FiBell className="text-gray-600 text-xl" />
            <div className="text-left md:text-right">
              <p className="text-gray-700 font-medium">Welcome, Admin</p>
              <p className="text-sm text-gray-400">Wed, 03 May 2025</p>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 md:gap-3 bg-gray-200 rounded-md mb-6 text-sm text-gray-400 p-2">
        {tabs.map((tab, idx) => {
          const tabNum = idx + 1;
          const isActive = activeTab === tabNum;
          return (
            <div
              key={tab}
              onClick={() => setActiveTab(tabNum)}
              className={`flex items-center px-3 md:px-5 py-2 cursor-pointer relative rounded-md ${
                isActive
                  ? "bg-gray-300 text-black font-semibold"
                  : "hover:text-black"
              }`}
            >
              <div
                className={`rounded-full border w-5 h-5 flex items-center justify-center mr-2 text-xs ${
                  isActive ? "bg-black text-white" : "text-gray-500"
                }`}
              >
                {tabNum}
              </div>
              {tab}
            </div>
          );
        })}
      </div>

      {/* Content */}
      {activeTab === 1 && (
        <div>
          <PatientInfoCard />

          {/* Info cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {/* Essential */}
            <div className="bg-white rounded-md shadow p-5">
              <h3 className="text-blue-600 font-semibold mb-2 text-sm">
                Essential Information
              </h3>
              <p className="text-gray-600 text-xs mb-2 flex justify-between">
                <span className="font-semibold">Mail Address</span>
                <span>rameshbabu@gmail.com</span>
              </p>
              <p className="text-gray-600 text-xs mb-2 flex justify-between">
                <span className="font-semibold">Phone Number</span>
                <span>+91 8765435679</span>
              </p>
              <p className="text-gray-600 text-xs mb-2 flex justify-between">
                <span className="font-semibold">Guardian</span>
                <span>Son</span>
              </p>
              <p className="text-gray-600 text-xs flex justify-between">
                <span className="font-semibold">Blood Group</span>
                <span>B+ve</span>
              </p>
            </div>

            {/* General */}
            <div className="bg-white rounded-md shadow p-5">
              <h3 className="text-blue-600 font-semibold mb-2 text-sm">
                General Information
              </h3>
              {[
                ["Found Us on", "Social Media"],
                ["Referred By", "Buji Babu"],
                ["Specialization", "Orthodontics"],
                ["Grouping To", "ICICI Insurance"],
              ].map(([label, value]) => (
                <p
                  key={label}
                  className="text-gray-600 text-xs mb-2 flex justify-between"
                >
                  <span className="font-semibold">{label}</span>
                  <span>{value}</span>
                </p>
              ))}
            </div>

            {/* IDs */}
            <div className="bg-white rounded-md shadow p-5">
              <h3 className="text-blue-600 font-semibold mb-2 text-sm">
                IDs & Other Information
              </h3>
              {[
                ["OP / IP ID", "68768FERGDT"],
                ["ABHA ID", "465464LIK"],
                ["Aadhar No", "7878 7894 5612"],
                ["Branch", "Madhapur Hyderabad"],
              ].map(([label, value]) => (
                <p
                  key={label}
                  className="text-gray-600 text-xs mb-2 flex justify-between"
                >
                  <span className="font-semibold">{label}</span>
                  <span>{value}</span>
                </p>
              ))}
            </div>
          </div>

          {/* Purpose of Visit */}
          <div className="bg-white rounded-md shadow p-5 mb-6">
            <h3 className="text-blue-600 font-semibold mb-2 text-sm">
              Purpose Of Visit
            </h3>
            <div className="flex flex-wrap gap-2">
              {["Teeth Pain", "Teeth Pain", "Teeth Pain"].map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-gray-400 text-white text-xs rounded-full px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Remarks */}
          <div className="bg-white rounded-md shadow p-5">
            <h3 className="text-blue-600 font-semibold mb-2 text-sm">
              Remarks
            </h3>
            <p className="text-gray-500 text-xs">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout.
            </p>
          </div>
        </div>
      )}

      {activeTab === 2 && (
        <div>
          <PatientInfoCard />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {reportsData.map(({ id, title, date, image }) => (
              <div
                key={id}
                className="bg-white rounded-md shadow p-4 flex flex-col"
              >
                <div className="flex justify-between mb-2 text-xs">
                  <span className="text-blue-600 font-semibold">{title}</span>
                  <span className="text-gray-500">{date}</span>
                </div>
                <Image
                  src={image}
                  alt={title}
                  width={100}
                  height={100}
                  className="w-full h-40 object-contain border mb-4"
                />
                <button className="bg-blue-600 text-white py-1 rounded text-sm w-full hover:bg-blue-700">
                  View
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 3 && (
        <div>
          <PatientInfoCard />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {prescriptionsData.map(({ id, title, date, image }) => (
              <div
                key={id}
                className="bg-white rounded-md shadow p-4 flex flex-col"
              >
                <div className="flex justify-between mb-2 text-xs">
                  <span className="text-blue-600 font-semibold">{title}</span>
                  <span className="text-gray-500">{date}</span>
                </div>
                <Image
                  src={image}
                  alt={title}
                  width={100}
                  height={100}
                  className="w-full h-40 object-contain border mb-4"
                />
                <button className="bg-blue-600 text-white py-1 rounded text-sm w-full hover:bg-blue-700">
                  View
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 4 && (
        <div>
          <PatientInfoCard />
          <div className="space-y-4">
            {treatmentPlans.map(
              ({ title, date, status, highlight, description }, idx) => (
                <div key={idx} className="bg-white rounded-md shadow p-4">
                  <div className="flex justify-between mb-1">
                    <h3 className="text-blue-700 font-semibold text-sm">
                      {title}
                    </h3>
                    <span className="text-gray-400 text-xs bg-gray-100 px-2 py-0.5 rounded">
                      {status}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{date}</span>
                  {highlight && (
                    <p className="text-yellow-700 font-bold text-xs mt-1">
                      {highlight}
                    </p>
                  )}
                  <p className="text-gray-600 text-xs mt-2">{description}</p>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {activeTab === 5 && (
        <div>
          <PatientInfoCard />
          <div className="flex justify-center py-10">
            <h2 className="text-gray-400 text-xl">Hold</h2>
          </div>
        </div>
      )}

      {activeTab === 6 && (
        <div>
          <PatientInfoCard />
          <div className="bg-white rounded-md shadow p-4">
            <h3 className="text-blue-600 font-semibold text-sm mb-2">
              Discharge Note{" "}
              <span className="text-gray-400 text-xs">14-11-2025</span>
            </h3>
            <p className="text-gray-600 text-xs leading-relaxed">
              {dischargeNote}
            </p>
          </div>
        </div>
      )}

      {activeTab === 7 && (
        <div>
          <PatientInfoCard />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {billData.map(({ id, title, date, image }) => (
              <div
                key={id}
                className="bg-white rounded-md shadow p-4 flex flex-col"
              >
                <div className="flex justify-between mb-2 text-xs">
                  <span className="text-blue-600 font-semibold">{title}</span>
                  <span className="text-gray-500">{date}</span>
                </div>
                <Image
                  src={image}
                  alt={title}
                  width={100}
                  height={100}
                  className="w-full h-40 object-contain border mb-4"
                />
                <button className="bg-blue-600 text-white py-1 rounded text-sm w-full hover:bg-blue-700">
                  View
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDetails;
