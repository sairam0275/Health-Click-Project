"use client";

import React, { useState } from "react";
import { FiBell } from "react-icons/fi";
import { FaRegFileAlt } from "react-icons/fa";
import { CiSettings } from "react-icons/ci";
import { HiArrowUpTray } from "react-icons/hi2";
import { IoEyeOutline } from "react-icons/io5";
import { Bold, Italic, Underline, AlignLeft } from "lucide-react";

export default function LetterHeadPage() {
  const [activeTab, setActiveTab] = useState<"page" | "content" | "signatures">(
    "page"
  );

  // Page Config state
  const [pageSize, setPageSize] = useState("A4");
  const [pageOrientation, setPageOrientation] = useState("");
  const [topMargin, setTopMargin] = useState("2.25");
  const [leftMargin, setLeftMargin] = useState("1");
  const [bottomMargin, setBottomMargin] = useState("1.25");
  const [rightMargin, setRightMargin] = useState("0.5");
  const [fontStyle, setFontStyle] = useState("Arial");
  const [headingFontSize, setHeadingFontSize] = useState("1");
  const [contentFontSize, setContentFontSize] = useState("1.25");
  const [subContentFontSize, setSubContentFontSize] = useState("0.5");
  const [showPowered, setShowPowered] = useState(false);
  const [coloredPrint, setColoredPrint] = useState(false);

  // Content tab state
  const [headerText, setHeaderText] = useState("");
  const [subHeaderText, setSubHeaderText] = useState("");
  const [address, setAddress] = useState(
    "200 Dutch Meadows Ln, Gentville NY 12302"
  );
  const [contact, setContact] = useState("FOR APPOINTMENT : 78985 23862");
  const [logo, setLogo] = useState<File | null>(null);

function clearAll(){
    setPageSize("");
    setPageOrientation("Portrait");
    setTopMargin("2.25");
    setLeftMargin("1");
    setBottomMargin("1.25");
    setRightMargin("0.5");
    setFontStyle("Arial");
    setHeadingFontSize("1");
    setContentFontSize("1.25");
    setSubContentFontSize("0.5");
    setShowPowered(false);
    setColoredPrint(false);
    setHeaderText("Company name");
    setSubHeaderText("Dr Dharmit Shrivastav");
    setAddress("200 Dutch Meadows Ln, Gentville NY 12302");
    setContact("FOR APPOINTMENT : 78985 23862");
    setLogo(null);
  }

function saveSettings(){
    const payload = {
      pageSize,
      pageOrientation,
      topMargin,
      leftMargin,
      bottomMargin,
      rightMargin,
      fontStyle,
      headingFontSize,
      contentFontSize,
      subContentFontSize,
      showPowered,
      coloredPrint,
      headerText,
      subHeaderText,
      address,
      contact,
      logo,
    };
    console.log("save print settings:", payload);
    alert("Saved (check console)");
}

  return (
    <div className="min-h-screen bg-[#f3f5f8]">
      <div>
        {/* Header */}
        <header className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div>
            <h2 className="font-semibold text-gray-800 text-lg">Letter Head</h2>
            <nav className="text-gray-400 text-sm mt-1">
              Hospital Settings &gt;{" "}
              <span className="text-gray-600">Letter Head</span>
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

        <div className="max-w-[1180px] mx-auto py-8 px-4 sm:px-6">
          {/* Breadcrumb + Title */}
          <div className="mb-6">
            <h1 className="mt-2 text-[26px] font-semibold text-[#111827]">
              Print Settings
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Customize your letterhead and document settings
            </p>
          </div>


          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <button
              onClick={() => setActiveTab("page")}
              className={`text-sm px-4 py-2 rounded-md ${
                activeTab === "page"
                  ? "bg-white border border-b-0 border-gray-100 shadow-sm"
                  : "text-gray-400"
              }`}
            >
              <FaRegFileAlt className="inline-block mr-1 text-black" />
              Page Configuration
            </button>
            <button
              onClick={() => setActiveTab("content")}
              className={`text-sm px-4 py-2 rounded-md ${
                activeTab === "content"
                  ? "bg-white border border-b-0 border-gray-100 shadow-sm"
                  : "text-gray-400"
              }`}
            >
              <CiSettings className="inline-block mr-1 text-black" />
              Content
            </button>
            <button
              onClick={() => setActiveTab("signatures")}
              className={`text-sm px-4 py-2 rounded-md ${
                activeTab === "signatures"
                  ? "bg-white border border-b-0 border-gray-100 shadow-sm"
                  : "text-gray-400"
              }`}
            >
              <HiArrowUpTray className="inline-block mr-1 text-black" />
              Signatures
            </button>
          </div>
          {/* Main grid: stack on small screens, two columns on large */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
            {/* LEFT: Content of active tab */}
            <div className="space-y-4">
              {activeTab === "page" && (
                <div
                  className="bg-white rounded-lg border border-[#e9edf1] overflow-hidden"
                  style={{ boxShadow: "0 10px 30px rgba(17,24,39,0.04)" }}
                >
                  <div className="p-6">
                    {/* Section title */}
                    <div className="flex items-center gap-3 text-sm text-[#374151] font-medium mb-4">
                      <div className="w-4 h-4 rounded-sm " />
                      <FaRegFileAlt className="inline-block mr-1 text-[#2563EB]" />
                      <div>Page Configuration</div>
                    </div>

                    {/* Form */}
                    <div className="space-y-6">
                      {/* Row 1: Page size & orientation */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-gray-500 mb-2">
                            Page Size
                          </label>
                          <select
                            value={pageSize}
                            onChange={(e) => setPageSize(e.target.value)}
                            className="w-full text-sm px-3 py-2 border border-[#e6e9ee] rounded-md bg-white focus:outline-none"
                          >
                            <option>A4</option>
                            <option>Letter</option>
                            <option>A5</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-gray-500 mb-2">
                            Page Orientation
                          </label>
                          <select
                            value={pageOrientation}
                            onChange={(e) => setPageOrientation(e.target.value)}
                            className="w-full text-sm px-3 py-2 border border-[#e6e9ee] rounded-md bg-white focus:outline-none"
                          >
                            <option>Portrait</option>
                            <option>Landscape</option>
                          </select>
                        </div>
                      </div>

                      {/* Row 2: Margins (responsive) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Top Margin */}
                        <div>
                          <label className="block text-xs text-gray-500 mb-2">
                            Top Margin
                          </label>
                          <div className="relative">
                            <input
                              value={topMargin}
                              onChange={(e) => setTopMargin(e.target.value)}
                              className="w-full text-sm px-2 py-2 border border-gray-300 rounded-md focus:outline-none pr-8"
                            />
                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                              in
                            </span>
                          </div>
                        </div>

                        {/* Left Margin */}
                        <div>
                          <label className="block text-xs text-gray-500 mb-2">
                            Left Margin
                          </label>
                          <div className="relative">
                            <input
                              value={leftMargin}
                              onChange={(e) => setLeftMargin(e.target.value)}
                              className="w-full text-sm px-2 py-2 border border-gray-300 rounded-md focus:outline-none pr-8"
                            />
                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                              in
                            </span>
                          </div>
                        </div>

                        {/* Bottom Margin */}
                        <div>
                          <label className="block text-xs text-gray-500 mb-2">
                            Bottom Margin
                          </label>
                          <div className="relative">
                            <input
                              value={bottomMargin}
                              onChange={(e) => setBottomMargin(e.target.value)}
                              className="w-full text-sm px-2 py-2 border border-gray-300 rounded-md focus:outline-none pr-8"
                            />
                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                              in
                            </span>
                          </div>
                        </div>

                        {/* Right Margin */}
                        <div>
                          <label className="block text-xs text-gray-500 mb-2">
                            Right Margin
                          </label>
                          <div className="relative">
                            <input
                              value={rightMargin}
                              onChange={(e) => setRightMargin(e.target.value)}
                              className="w-full text-sm px-2 py-2 border border-gray-300 rounded-md focus:outline-none pr-8"
                            />
                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                              in
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Row 3: Font style & sizes (responsive) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-xs text-gray-500 mb-2">
                            Font Style
                          </label>
                          <select
                            value={fontStyle}
                            onChange={(e) => setFontStyle(e.target.value)}
                            className="w-full text-sm px-3 py-2 border border-[#e6e9ee] rounded-md bg-white focus:outline-none"
                          >
                            <option>Arial</option>
                            <option>Helvetica</option>
                            <option>Times New Roman</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-gray-500 mb-2">
                            Heading font size
                          </label>
                          <select
                            value={headingFontSize}
                            onChange={(e) => setHeadingFontSize(e.target.value)}
                            className="w-full text-sm px-3 py-2 border border-[#e6e9ee] rounded-md bg-white focus:outline-none"
                          >
                            <option>1</option>
                            <option>1.25</option>
                            <option>1.5</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-gray-500 mb-2">
                            Content font size
                          </label>
                          <select
                            value={contentFontSize}
                            onChange={(e) => setContentFontSize(e.target.value)}
                            className="w-full text-sm px-3 py-2 border border-[#e6e9ee] rounded-md bg-white focus:outline-none"
                          >
                            <option>1.25</option>
                            <option>1</option>
                            <option>1.5</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs text-gray-500 mb-2">
                            Sub-content font size
                          </label>
                          <select
                            value={subContentFontSize}
                            onChange={(e) =>
                              setSubContentFontSize(e.target.value)
                            }
                            className="w-full text-sm px-3 py-2 border border-[#e6e9ee] rounded-md bg-white focus:outline-none"
                          >
                            <option>0.5</option>
                            <option>0.75</option>
                            <option>1</option>
                          </select>
                        </div>
                      </div>

                      {/* Row 4: Checkboxes */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input
                            type="checkbox"
                            checked={showPowered}
                            onChange={() => setShowPowered((v) => !v)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">
                            Show Powered by Health Click
                          </span>
                        </label>

                        <label className="flex items-center gap-2 text-sm text-gray-600">
                          <input
                            type="checkbox"
                            checked={coloredPrint}
                            onChange={() => setColoredPrint((v) => !v)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">Colored Print</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Card footer: Clear All / Save */}
                  <div className="px-6 py-4 border-t border-[#eef2f6] bg-white flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-end">
                    <button
                      onClick={clearAll}
                      className="px-4 py-2 border border-[#0b73ff] text-[#0b73ff] rounded-md text-sm bg-white w-full sm:w-auto"
                    >
                      Clear All
                    </button>

                    <button
                      onClick={saveSettings}
                      className="px-5 py-2 bg-[#0b73ff] text-white rounded-md text-sm w-full sm:w-auto"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "content" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* ---------------- HEADER CONTENT ---------------- */}
                  <div className="bg-white p-6">
                    {/* Title */}
                    <div className="mb-5 flex items-center gap-2 text-sm font-medium text-[#374151]">
                      <div className="w-4 h-4 rounded-sm " />
                      <FaRegFileAlt className="inline-block mr-1 text-[#2563EB]" />
                      <span className="text-[15px]">Header Content</span>
                    </div>

                    {/* Hospital Name */}
                    <div className="mb-4">
                      <label className="block text-xs text-gray-500 mb-2">
                        Hospital Name
                      </label>
                      <input
                        type="text"
                        placeholder="Eg: Thanks for reference"
                        className="w-full text-sm border border-gray-300 rounded-md px-3 py-2 focus:outline-none"
                      />
                    </div>

                    {/* Upload Logo */}
                    <div className="mb-6">
                      <label className="block text-xs text-gray-500 mb-2">
                        Upload Logo
                      </label>
                      <div
                        onClick={() =>
                          document.getElementById("logoUpload")?.click()
                        }
                        className="w-full border-2 border-dashed border-gray-300 rounded-md px-3 py-6 text-center text-xs text-gray-400 cursor-pointer hover:bg-gray-50"
                      >
                        Choose a file...
                      </div>
                      <input
                        id="logoUpload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            console.log(
                              "Selected file:",
                              e.target.files[0].name
                            );
                          }
                        }}
                      />
                    </div>

                    {/* Left Content */}
                    <div className="mb-4">
                      <label className="block text-xs text-gray-500 mb-2">
                        Left Content
                      </label>
                      <div className="border border-gray-200 rounded-md overflow-hidden">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between px-3 py-2 bg-white border-b border-gray-100">
                          <select className="text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none">
                            <option>Font size</option>
                            <option>12px</option>
                            <option>14px</option>
                            <option>16px</option>
                          </select>
                          <div className="flex items-center gap-2 text-gray-500">
                            <Bold size={14} />
                            <Italic size={14} />
                            <Underline size={14} />
                            <AlignLeft size={14} />
                          </div>
                        </div>
                        <textarea
                          rows={4}
                          placeholder="Eg: xxxx"
                          className="w-full text-sm px-3 py-3 resize-none border-0 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Right Content */}
                    <div>
                      <label className="block text-xs text-gray-500 mb-2">
                        Right Content
                      </label>
                      <div className="border border-gray-200 rounded-md overflow-hidden">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between px-3 py-2 bg-white border-b border-gray-100">
                          <select className="text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none">
                            <option>Font size</option>
                            <option>12px</option>
                            <option>14px</option>
                            <option>16px</option>
                          </select>
                          <div className="flex items-center gap-2 text-gray-500">
                            <Bold size={14} />
                            <Italic size={14} />
                            <Underline size={14} />
                            <AlignLeft size={14} />
                          </div>
                        </div>
                        <textarea
                          rows={4}
                          placeholder="Eg: xxxx"
                          className="w-full text-sm px-3 py-3 resize-none border-0 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* ---------------- FOOTER CONTENT ---------------- */}
                  <div className="bg-white p-6">
                    {/* Title */}
                    <div className="mb-5 flex items-center gap-2 text-sm font-medium text-[#374151]">
                      <div className="w-4 h-4 rounded-sm " />
                      <FaRegFileAlt className="inline-block mr-1 text-[#2563EB]" />
                      <span className="text-[15px]">Footer Content</span>
                    </div>

                    {/* Address */}
                    <div className="mb-5">
                      <label className="block text-xs text-gray-500 mb-2">
                        Address
                      </label>
                      <textarea
                        rows={3}
                        placeholder="200 Dutch Meadows Ln, Glenville NY 12302"
                        className="w-full text-sm border border-gray-300 rounded-md px-3 py-2 resize-none focus:outline-none"
                      />
                    </div>

                    {/* Left Content */}
                    <div className="mb-4">
                      <label className="block text-xs text-gray-500 mb-2">
                        Left Content
                      </label>
                      <div className="border border-gray-200 rounded-md overflow-hidden">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between px-3 py-2 bg-white border-b border-gray-100">
                          <select className="text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none">
                            <option>Font size</option>
                            <option>12px</option>
                            <option>14px</option>
                            <option>16px</option>
                          </select>
                          <div className="flex items-center gap-2 text-gray-500">
                            <Bold size={14} />
                            <Italic size={14} />
                            <Underline size={14} />
                            <AlignLeft size={14} />
                          </div>
                        </div>
                        <textarea
                          rows={4}
                          placeholder="Eg: xxxx"
                          className="w-full text-sm px-3 py-3 resize-none border-0 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Right Content */}
                    <div>
                      <label className="block text-xs text-gray-500 mb-2">
                        Right Content
                      </label>
                      <div className="border border-gray-200 rounded-md overflow-hidden">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between px-3 py-2 bg-white border-b border-gray-100">
                          <select className="text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none">
                            <option>Font size</option>
                            <option>12px</option>
                            <option>14px</option>
                            <option>16px</option>
                          </select>
                          <div className="flex items-center gap-2 text-gray-500">
                            <Bold size={14} />
                            <Italic size={14} />
                            <Underline size={14} />
                            <AlignLeft size={14} />
                          </div>
                        </div>
                        <textarea
                          rows={4}
                          placeholder="Eg: xxxx"
                          className="w-full text-sm px-3 py-3 resize-none border-0 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-[#eef2f6] bg-white flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-end">
                      <button
                        onClick={clearAll}
                        className="px-2 py-2 border border-[#0b73ff] text-[#0b73ff] rounded-md text-sm bg-white w-full sm:w-auto"
                      >
                        Clear All
                      </button>

                      <button
                        onClick={saveSettings}
                        className="px-5 py-2 bg-[#0b73ff] text-white rounded-md text-sm w-full sm:w-auto"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "signatures" && (
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
                  {/* Title */}
                  <div className="flex items-center gap-2 mb-6">
                    <FaRegFileAlt className="inline-block mr-1 text-[#2563EB]" />
                    <span className="text-sm font-medium text-gray-700">
                      Signatures
                    </span>
                  </div>

                  {/* Toggle buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">
                        Show left signature
                      </span>
                      <button className="w-10 h-5 rounded-full bg-gray-200 relative">
                        <span className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">
                        Show right signature
                      </span>
                      <button className="w-10 h-5 rounded-full bg-gray-200 relative">
                        <span className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
                      </button>
                    </div>
                  </div>

                  {/* Input fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs text-gray-500 mb-2">
                        Doctor left signature
                      </label>
                      <input
                        type="text"
                        placeholder="Eg: Thanks for reference"
                        className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-2">
                        Doctor right signature
                      </label>
                      <input
                        type="text"
                        placeholder="Eg: Dr. Sivapriya"
                        className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-2">
                        Default signature
                      </label>
                      <textarea
                        placeholder="Dr. Sivapriya&#10;1234578&#10;Dentist"
                        rows={3}
                        className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-2">
                        Upload Signature
                      </label>
                      <div
                        onClick={() =>
                          document.getElementById("signatureUpload")?.click()
                        }
                        className="w-full border-2 border-dashed border-gray-300 rounded-md px-3 py-6 text-center text-xs text-gray-400 cursor-pointer hover:bg-gray-50"
                      >
                        Choose a file...
                      </div>
                      <input
                        id="signatureUpload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                      />
                    </div>
                  </div>

                  {/* Buttons: Clear All / Save */}
                  <div className="px-6 py-4 border-t border-[#eef2f6] bg-white flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-end">
                    <button
                      onClick={clearAll}
                      className="px-2 py-2 border border-[#0b73ff] text-[#0b73ff] rounded-md text-sm bg-white w-full sm:w-auto"
                    >
                      Clear All
                    </button>

                    <button
                      onClick={saveSettings}
                      className="px-5 py-2 bg-[#0b73ff] text-white rounded-md text-sm w-full sm:w-auto"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}

              <p className="mt-6 text-[11px] text-gray-400 leading-4">
                We will use default signature if you have enabled Show right
                signature and above text area and upload signature are blank. We
                will use Uploaded signature if you have enabled Show right
                signature and above text area is blank.
              </p>
            </div>

            {/* RIGHT: Live Preview */}
            <div className="space-y-3">
              {/* Live Preview label */}
              <div className="text-sm text-[#374151] font-medium mb-2 flex items-center gap-2 ">
                <div className="w-3 h-3 rounded-full bg-[#eef2ff]" />
                <IoEyeOutline className="inline-block mr-1 text-blue-700" />
                <div>Live Preview</div>
              </div>

              <div
                className="bg-white border rounded-lg p-4"
                style={{
                  borderColor: "#e9edf1",
                  boxShadow: "0 10px 20px rgba(17,24,39,0.04)",
                }}
              >
                <div
                  className="bg-white rounded-md overflow-hidden"
                  style={{ border: "1px solid #f1f4f7", minHeight: 560 }}
                >
                  <div className="p-6">
                    {/* Header area */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-[12px]"
                          style={{ background: "#2563EB", color: "white" }}
                        >
                          <IoEyeOutline />
                        </div>

                        <div className="text-[13px] leading-tight">
                          <div className="font-semibold text-[#111827]">
                            {headerText}
                          </div>
                          <div className="text-[12px] text-gray-500 mt-1">
                            {subHeaderText}
                          </div>
                        </div>
                      </div>

                      <div className="text-right text-[12px]">
                        <div className="font-semibold text-[#111827]">
                          Dr Vandana Shrivastav
                        </div>
                        <div className="text-[11px] text-gray-500">
                          MS (Opth)
                        </div>
                        <div className="text-[11px] text-gray-400">
                          Medicsafe F.R.E.C.
                        </div>
                      </div>
                    </div>

                    {/* subtle divider that matches the screenshot */}
                    <div
                      className="h-px"
                      style={{ background: "#f3f6f8", marginBottom: 12 }}
                    />
                    {/* Document content area (light gray) */}
                    <div
                      className="rounded-md flex items-center justify-center text-gray-300 text-xs"
                      style={{
                        height: 340,
                        background: "#fbfbfd",
                        border: "1px solid #f3f6f8",
                      }}
                    >
                      Document content area
                    </div>

                    {/* Footer area */}
                    <div className="mt-6 text-[11px] text-gray-500 leading-tight">
                      <div>{address}</div>
                      <div className="mt-1">{contact}</div>
                      <div className="mt-1 text-xs text-gray-400">
                        Time: Mon - Sat | 10:30 am to 12:30 pm &amp; 05:30 pm to
                        08:00 pm
                      </div>
                  </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Buttons (commented out in original) */}
          <div className="h-8" />
        </div>
      </div>
    </div>
  );
}
