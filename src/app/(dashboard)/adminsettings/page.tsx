"use client";

import React, { useState } from "react";
import { FiBell } from "react-icons/fi";
import { FiEdit2, FiPlus } from "react-icons/fi";

const TIME_OPTIONS = [
  "2min",
  "5min",
  "10min",
  "15min",
  "20min",
  "25min",
  "30min",
];
const TABS = ["Profile", "Branches", "CalendarSettings"];

export default function AdminSettingsPage() {
  const [username, setUsername] = useState("Abdul");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountType, setAccountType] = useState("");
  const [branch, setBranch] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [acctHolder, setAcctHolder] = useState("");
  const [timeIndex, setTimeIndex] = useState(2); // default 10min
  const [activeTab, setActiveTab] = useState("Profile");

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start py-4 sm:py-6 md:py-8 lg:py-9">
      <div className="w-full max-w-[1100px] px-4 sm:px-6">
        {/* Page title */}
        <header className="mb-4 sm:mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
          <div>
            <h2 className="font-semibold text-gray-800 text-base sm:text-lg">
              Admin Settings
            </h2>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4 text-gray-600 text-xs font-semibold w-full sm:w-auto justify-between sm:justify-end">
            <button
              title="Notification"
              className="hover:text-gray-900 flex-shrink-0"
            >
              <FiBell size={24} className="" />
            </button>
            <div className="text-right flex-1 sm:flex-none">
              <p className="font-semibold text-gray-900 text-xs sm:text-sm">
                Welcome, Admin
              </p>
              <p className="text-xs text-gray-500 mt-0.5">Wed, 03 May 2025</p>
            </div>
          </div>
        </header>

        {/* Profile small card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-3 sm:p-4 w-full mb-4 sm:mb-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-200 flex items-center justify-center text-gray-600 font-semibold text-sm sm:text-base flex-shrink-0">
              A
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[16px] sm:text-[18px] font-semibold text-gray-800 truncate">
                {username}
              </div>
              <div className="text-[11px] sm:text-[12px] text-gray-400">
                -Branch Admin
              </div>
            </div>
          </div>
        </div>

        {/* Main card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8">
          {/* Tabs */}
          <h1 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 sm:mb-6">
            Account Details
          </h1>
          <div className="flex border-b border-gray-200 mb-4 sm:mb-5 overflow-x-auto text-xs sm:text-sm pb-2">
            {TABS.map((tab) => (
              <div
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`mr-3 sm:mr-6 pb-2 cursor-pointer whitespace-nowrap flex-shrink-0 px-2 py-1 ${
                  activeTab === tab
                    ? "border-b-2 border-blue-600 text-blue-600 font-semibold"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </div>
            ))}
          </div>

          {/* Profile Tab */}
          {activeTab === "Profile" && (
            <form className="space-y-4 sm:space-y-6">
              {/* Username + Password row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    User Name
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px] focus:outline-none focus:ring-1 focus:ring-blue-400"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Password
                  </label>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <input
                      disabled
                      value={"••••••••"}
                      className="flex-1 h-10 px-2 border border-gray-300 rounded text-[12px] sm:text-[13px] bg-gray-50/50"
                    />
                    <button
                      type="button"
                      className="h-10 px-2 sm:px-4 rounded border border-gray-300 text-[12px] sm:text-[13px] text-gray-600 whitespace-nowrap"
                    >
                      Change Password
                    </button>
                  </div>
                </div>
              </div>

              {/* Bank Details Title */}
              <div className="text-[12px] sm:text-[13px] text-gray-600 font-medium mb-3 sm:mb-4">
                Bank Details
              </div>

              {/* Bank details grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Bank Name
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Account number
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Account Type
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Branch
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    IFSC CODE
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                    value={ifsc}
                    onChange={(e) => setIfsc(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Account Holder Name
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                    value={acctHolder}
                    onChange={(e) => setAcctHolder(e.target.value)}
                  />
                </div>
              </div>

              {/* Session Time Out */}
              <div className="mt-6 sm:mt-8">
                <div className="text-[12px] sm:text-[13px] text-blue-600 font-medium mb-2 sm:mb-3">
                  Session Time Out
                </div>

                <div className=" sm:items-center sm:flex-row sm:gap-6 gap-4">
                  <div className="flex gap-2 sm:gap-4 text-[11px] sm:text-[12px] text-gray-500 w-full sm:w-[220px] justify-start sm:justify-center overflow-x-auto pb-2">
                    {TIME_OPTIONS.map((t, idx) => (
                      <div
                        key={t}
                        className={`cursor-pointer whitespace-nowrap flex-shrink-0 px-2 py-1 ${
                          idx === timeIndex
                            ? "text-blue-600 font-medium"
                            : "text-gray-500 hover:text-gray-700"
                        }`}onClick={() => setTimeIndex(idx)} >
                        {t}
                      </div>
                    ))}
                  </div>

                  <div className="w-full sm:w-auto">
                    <div className="flex flex-col mt-4">
                      <input
                        type="range"
                        min={0}
                        max={TIME_OPTIONS.length - 1}
                        value={timeIndex}
                        onChange={(e) => setTimeIndex(Number(e.target.value))}
                        className="w-full sm:w-[312px] h-2 appearance-none bg-gray-200 rounded-lg"
                      />
                      <div className="mt-2 text-[11px] sm:text-[12px] text-gray-500 text-center sm:text-left">
                        Selected:{" "}
                        <span className="text-gray-800 font-medium">
                          {TIME_OPTIONS[timeIndex]}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Save button */}
              <div className="flex justify-center sm:justify-end mt-8 sm:mt-10 pt-4">
                <button
                  type="button"
                  className="bg-blue-600 text-white text-[13px] sm:text-[14px] px-5 sm:px-6 py-2 rounded shadow w-full sm:w-auto max-w-xs sm:max-w-none"
                >
                  Save
                </button>
              </div>
            </form>
          )}

          {/* Branches Tab */}
          {activeTab === "Branches" && (
            <form className="space-y-4 sm:space-y-6">
              {/* Sub Department Profile Details Title */}
              <div className="text-[12px] sm:text-[13px] text-gray-600 font-medium mb-4 sm:mb-6">
                Sub Department Profile Details
              </div>

              {/* Row 1: Sub-Branch + Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Sub-Branch Name
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                  />
                </div>
                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Location
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Madhapur, Hyderabad"
                  />
                </div>
              </div>

              {/* Row 2: Owner Name + Short Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Owner Name
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                  />
                </div>
                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Short Name
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                  />
                </div>
              </div>

              {/* Row 3: Contact Info + Email ID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Contact Information
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                  />
                </div>
                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    Email Id
                  </label>
                  <input
                    type="email"
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                  />
                </div>
              </div>

              {/* Row 4: GST Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div>
                  <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                    GST Number
                  </label>
                  <input
                    className="w-full h-10 px-3 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                    placeholder="Placeholder"
                  />
                </div>
              </div>

              {/* Section: Dental */}
              <div className="mb-4 sm:mb-6">
                <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                  Dental
                </label>

                {/* container like input with chips on left + add button on right */}
                <div
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border rounded-md px-3 py-3"
                  style={{ borderColor: "#E6EEF3", background: "#FFFFFF" }}
                >
                  <div className="flex flex-wrap gap-2 items-center w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                    {[
                      "Orthodontics",
                      "Pediatric Dentistry",
                      "Oral",
                      "Oral Pathology",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 whitespace-nowrap px-3 py-1 border rounded-full bg-white flex-shrink-0"
                        style={{ borderColor: "#E6EEF3" }}
                      >
                        <span className="text-[11px] sm:text-[12px] text-gray-600 truncate max-w-[120px] sm:max-w-none">
                          {item}
                        </span>

                        {/* small icon inside the pill (right side) */}
                        <span
                          className="flex items-center justify-center w-5 h-5 rounded-sm flex-shrink-0"
                          style={{
                            border: "1px solid #D1E7FF",
                            background: "#FFFFFF",
                          }}
                          aria-hidden
                        >
                          <FiEdit2 className="w-3 h-3 text-[#0b73ff]" />
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* plus button framed on the right - matches the round/outlined look in the image */}
                  <button
                    type="button"
                    className="flex items-center justify-center w-8 h-8 rounded-md flex-shrink-0 mt-2 sm:mt-0"
                    style={{
                      border: "1px solid #E6EEF3",
                      background: "#FFFFFF",
                    }}
                    aria-label="Add dental"
                  >
                    <FiPlus className="text-gray-500" size={14} />
                  </button>
                </div>
              </div>

              {/* Cardiology */}
              <div className="mb-4 sm:mb-6">
                <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                  Cardiology
                </label>

                <div
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border rounded-md px-3 py-3"
                  style={{ borderColor: "#E6EEF3", background: "#FFFFFF" }}
                >
                  <div className="flex flex-wrap gap-2 items-center w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                    {[
                      "Interventional Cardiology",
                      "Nuclear Cardiology",
                      "Echocardiography",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 whitespace-nowrap px-3 py-1 border rounded-full bg-white flex-shrink-0"
                        style={{ borderColor: "#E6EEF3" }}
                      >
                        <span className="text-[11px] sm:text-[12px] text-gray-600 truncate max-w-[120px] sm:max-w-none">
                          {item}
                        </span>

                        <span
                          className="flex items-center justify-center w-5 h-5 rounded-sm flex-shrink-0"
                          style={{
                            border: "1px solid #D1E7FF",
                            background: "#FFFFFF",
                          }}
                          aria-hidden
                        >
                          <FiEdit2 className="w-3 h-3 text-[#0b73ff]" />
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="flex items-center justify-center w-8 h-8 rounded-md flex-shrink-0 mt-2 sm:mt-0"
                    style={{
                      border: "1px solid #E6EEF3",
                      background: "#FFFFFF",
                    }}
                    aria-label="Add cardiology"
                  >
                    <FiPlus className="text-gray-500" size={14} />
                  </button>
                </div>
              </div>

              {/* Gynecology (single input like screenshot) */}
              <div className="mb-4 sm:mb-6">
                <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                  Gynecology
                </label>
                <input
                  className="w-full h-10 px-3 border rounded text-[12px] sm:text-[13px] bg-white"
                  placeholder="Placeholder"
                  style={{ borderColor: "#E6EEF3" }}
                />
              </div>

              {/* Laboratory */}
              <div className="mb-4 sm:mb-6">
                <label className="block text-[11px] sm:text-[12px] text-gray-500 mb-2">
                  Laboratory
                </label>

                <div
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border rounded-md px-3 py-3"
                  style={{ borderColor: "#E6EEF3", background: "#FFFFFF" }}
                >
                  <div className="flex flex-wrap gap-2 items-center w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                    {[
                      "Diagnosis",
                      "Clinical Trials Labs",
                      "Blood bank",
                      "Blood bank",
                      "Blood bank",
                    ].map((item, idx) => (
                      <div
                        key={item + idx}
                        className="flex items-center gap-2 whitespace-nowrap px-3 py-1 border rounded-full bg-white flex-shrink-0"
                        style={{ borderColor: "#E6EEF3" }}
                      >
                        <span className="text-[11px] sm:text-[12px] text-gray-600 truncate max-w-[100px] sm:max-w-none">
                          {item}
                        </span>

                        {/* small icon inside each lab pill */}
                        <span
                          className="flex items-center justify-center w-5 h-5 rounded-sm flex-shrink-0"
                          style={{
                            border: "1px solid #D1E7FF",
                            background: "#FFFFFF",
                          }}
                          aria-hidden
                        >
                          <FiEdit2 className="w-3 h-3 text-[#0b73ff]" />
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="flex items-center justify-center w-8 h-8 rounded-md flex-shrink-0 mt-2 sm:mt-0"
                    style={{
                      border: "1px solid #E6EEF3",
                      background: "#FFFFFF",
                    }}
                    aria-label="Add laboratory"
                  >
                    <FiPlus className="text-gray-500" size={14} />
                  </button>
                </div>
              </div>

              {/* Save button */}
              <div className="flex justify-center sm:justify-end mt-8 sm:mt-10 pt-4">
                <button
                  type="button"
                  className="bg-blue-600 text-white text-[13px] sm:text-[14px] px-5 sm:px-6 py-2 rounded shadow w-full sm:w-auto max-w-xs sm:max-w-none"
                >
                  Save
                </button>
              </div>
            </form>
          )}

          {/* Calendar Settings tab (drop-in) */}
          {activeTab === "CalendarSettings" && (
            <div className="bg-white rounded-md border border-gray-200 p-4 sm:p-6">
              <h3 className="text-[13px] sm:text-[14px] font-medium text-gray-700 mb-4 sm:mb-6">
                Calendar Settings
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                {/* LEFT SIDE - Days + Shifts */}
                <div className="lg:col-span-2 space-y-3 sm:space-y-4">
                  {[
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ].map((day) => (
                    <div
                      key={day}
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 border-b border-gray-200 pb-3 sm:pb-3 last:border-b-0"
                    >
                      {/* Day Label */}
                      <span className="w-full sm:w-20 text-[12px] sm:text-[13px] font-medium text-blue-600 mb-2 sm:mb-0">
                        {day}
                      </span>

                      {/* Morning Shift */}
                      <div className="w-full sm:w-auto flex flex-col items-start sm:items-center gap-1 sm:gap-2">
                        <span className="text-[11px] sm:text-[12px] text-gray-500">
                          Morning Shift
                        </span>

                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <input
                            type="time"
                            className="flex-1 sm:w-26 h-9 px-2 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                            defaultValue="08:00"
                          />
                          <input
                            type="time"
                            className="flex-1 sm:w-26 h-9 px-2 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                            defaultValue="18:00"
                          />
                        </div>
                      </div>

                      {/* Night Shift */}
                      <div className="w-full sm:w-auto flex flex-col items-start sm:items-center gap-1 sm:gap-2 mt-3 sm:mt-0">
                        <span className="text-[11px] sm:text-[12px] text-gray-500">
                          Night Shift
                        </span>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                          <input
                            type="time"
                            className="flex-1 sm:w-26 h-9 px-2 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                            defaultValue="20:00"
                          />
                          <input
                            type="time"
                            className="flex-1 sm:w-26 h-9 px-2 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                            defaultValue="06:00"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* RIGHT SIDE - Calendar + Holiday */}
                <div className="lg:col-span-1 border-l border-gray-200 pl-0 lg:pl-6 pt-4 lg:pt-0">
                  {/* Calendar */}
                  <div className="border border-gray-200 rounded-md p-3 sm:p-4 mb-3 sm:mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <button className="px-2 bg-gray-200 border rounded text-xs sm:text-sm">
                        &lt;
                      </button>
                      <span className="text-[12px] sm:text-[13px] font-medium mx-2">
                        December 2025
                      </span>
                      <button className="px-2 border rounded bg-gray-200 text-xs sm:text-sm">
                        &gt;
                      </button>
                    </div>
                    <div className="grid grid-cols-7 text-center text-[11px] sm:text-[12px] text-gray-600 gap-0.5 sm:gap-1">
                      {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                        <span key={d} className="py-1 px-1">
                          {d}
                        </span>
                      ))}
                      {Array.from({ length: 31 }, (_, i) => (
                        <span
                          key={i}
                          className={`py-1 px-1 rounded cursor-pointer text-xs sm:text-sm ${
                            i + 1 === 18
                              ? "bg-blue-500 text-white"
                              : "hover:bg-gray-100"
                          }`}
                        >
                          {i + 1}
                        </span>
                      ))}
                    </div>
                  </div>
                  {/* Morning shift*/}

                  <div className="w-full sm:w-auto flex flex-col items-start sm:items-center gap-1 sm:gap-2">
                    <span className="text-[11px] sm:text-[12px] text-gray-500">
                      Morning Shift
                    </span>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <input
                        type="time"
                        className="flex-1 sm:w-26 h-9 px-2 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                        defaultValue="08:00"
                      />
                      <input
                        type="time"
                        className="flex-1 sm:w-26 h-9 px-2 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                        defaultValue="18:00"
                      />
                    </div>
                  </div>

                  <div className="w-full sm:w-auto flex flex-col items-start sm:items-center gap-1 sm:gap-2 mt-3 sm:mt-0">
                    <span className="text-[11px] sm:text-[12px] text-gray-500">
                      Night Shift
                    </span>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <input
                        type="time"
                        className="flex-1 sm:w-26 h-9 px-2 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                        defaultValue="20:00"
                      />
                      <input
                        type="time"
                        className="flex-1 sm:w-26 h-9 px-2 border border-gray-300 rounded text-[12px] sm:text-[13px]"
                        defaultValue="06:00"
                      />
                    </div>
                  </div>

                  {/* Holiday + Notes */}
                  <div className="space-y-3 mt-3 sm:mt-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] sm:text-[12px] text-gray-500">
                        Mark as Holiday
                      </span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-10 h-5 bg-gray-200 rounded-full peer-checked:bg-blue-500"></div>
                        <div className="absolute w-4 h-4 bg-white rounded-full top-0.5 left-0.5 peer-checked:translate-x-5 transition"></div>
                      </label>
                    </div>

                    <textarea
                      placeholder="Reason"
                      className="w-full border border-gray-300 rounded px-3 py-2 text-[12px] sm:text-[13px]"
                      rows={2}
                    ></textarea>

                    <button className="mt-3 px-4 sm:px-6 py-2 bg-blue-500 text-white rounded-md text-[12px] sm:text-[13px] w-full sm:float-right sm:w-auto">
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
