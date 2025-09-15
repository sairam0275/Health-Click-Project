"use client";
import React from "react";
import { FiBell, FiLock } from "react-icons/fi";

const Dashboard = () => {
  const summaryCards = [
    {
      title: "Total No of Patients",
      count: 36,
    },
    {
      title: "Total No of Doctors",
      count: 12,
    },
    {
      title: "Total No of Staff",
      count: 36,
    },
    {
      title: "Total No of Labs",
      count: 12,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6f8fc] px-8 py-6">
      {/* Top Bar */}
      <div className="flex justify-end items-start mb-8">
        <div className="flex items-center gap-4">
          <FiBell className="text-gray-600 text-xl" />
          <div className="text-right">
            <p className="text-gray-700 font-medium">Welcome, Admin</p>
            <p className="text-sm text-gray-400">Wed, 03 May 2025</p>
          </div>
        </div>
      </div>

      {/* Page Title */}
      <h1 className="text-lg font-semibold text-gray-800 mb-5">
        Organization Summary
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
        {summaryCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-md shadow-sm p-5 flex items-center justify-between"
          >
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 text-orange-500 p-2 rounded-md">
                <FiLock className="text-lg text-black" />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">{card.title}</p>
                <p className="text-2xl font-semibold text-gray-800">
                  {card.count}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
