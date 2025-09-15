// app/facilities/page.tsx
"use client";

import React, { useState } from "react";
import { FiBell } from "react-icons/fi";

type Lab = {
  name: string;
  remarks: string;
  template: string;
  status: "Active" | "In Active";
};

const labsData: Lab[] = [
  { name: "Ophthalmologist", remarks: "It is a long established fact that a reader will be distracted...", template: "View Template", status: "Active" },
  { name: "Gynecologist", remarks: "It is a long established fact that a reader will be distracted...", template: "View Template", status: "In Active" },
  { name: "Ophthalmologist", remarks: "It is a long established fact that a reader will be distracted...", template: "View Template", status: "In Active" },
];

export default function FacilitiesPage() {
  const [labs] = useState<Lab[]>(labsData);

  // Modal state and form
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [templateName, setTemplateName] = useState("");
  const [mrp, setMrp] = useState<string>("");
  const [remarks, setRemarks] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isActive, setIsActive] = useState(true);

  function openModal() {
    setTemplateName("");
    setMrp("");
    setRemarks("");
    setFile(null);
    setIsActive(true);
    setIsModalOpen(true);
  }

  function clearAll() {
    setTemplateName("");
    setMrp("");
    setRemarks("");
    setFile(null);
    setIsActive(false);
  }

  function saveForm() {
    console.log({ templateName, mrp, remarks, file, isActive });
    setIsModalOpen(false);
  }

  return (
    <div className="min-h-screen bg-[#f3f5f8]">
      <div className="max-w-[1180px] mx-auto py-6 px-4">
        {/* Header */}
        <header className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="font-semibold text-gray-800 text-lg">Facilities Labs</h2>
            <nav className="text-gray-400 text-sm mt-1">
              Hospital Settings &gt;{" "}
              <span className="text-gray-600">Facilities Labs</span>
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

        {/* Stats */}
        <div className="mb-6">
          <div className="bg-white rounded-lg border border-gray-100 shadow p-6">
            <div className="flex flex-wrap gap-6 sm:gap-9">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-sm bg-[#e8f6ff]" />
                <div>
                  <div className="text-[15px] font-semibold text-[#111827]">82</div>
                  <div className="text-sm text-gray-500">Total Lab</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-sm bg-[#f0fdf4]" />
                <div>
                  <div className="text-[15px] font-semibold text-[#111827]">52</div>
                  <div className="text-sm text-gray-500">Active Lab Templates</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-sm bg-[#f8f0ff]" />
                <div>
                  <div className="text-[15px] font-semibold text-[#111827]">5</div>
                  <div className="text-sm text-gray-500">InActive Lab Templates</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow overflow-hidden">
          {/* Top row */}
          <div className="px-4 sm:px-6 py-4  flex flex-col sm:flex-row gap-3 sm:items-center">
            <div className="text-sm text-[#374151] font-medium">Laboratory</div>
            <div className="sm:mx-auto text-sm text-[#374151] font-medium">Total - 500</div>
            <div className="sm:ml-auto flex flex-wrap gap-2">
              <input
                className="w-full sm:w-64 text-sm px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none"
                placeholder="Search"
              />
              <button className="text-sm px-3 py-2 border border-gray-200 rounded-md bg-white">Filter</button>
              <button className="text-sm px-3 py-2 border border-gray-200 rounded-md bg-white flex items-center gap-2">
                Download <span className="text-xs">▾</span>
              </button>
              <button
                onClick={openModal}
                className="text-sm px-3 py-2 bg-[#0b73ff] text-white rounded-md"
              >
                Add Template
              </button>
            </div>
          </div>

          {/* Column headers */}
          <div className="hidden md:grid grid-cols-[220px_1fr_160px_120px] gap-4 px-6 py-3  text-sm text-[#5b6b74] font-medium">
            <div>Name</div>
            <div>Remarks</div>
            <div>Template</div>
            <div>Status</div>
          </div>

          {/* Rows */}
          <div className="px-4 sm:px-6 py-1 divide-y divide-gray-100">
            {labs.map((lab, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-[220px_1fr_160px_120px] gap-4 py-4 text-sm"
              >
                <div className="text-[#374151] font-medium md:pl-3">{lab.name}</div>
                <div className="text-gray-500 break-words">{lab.remarks}</div>
                <div>
                  <button className="text-gray-500 underline">{lab.template}</button>
                </div>
                <div className="flex md:justify-start">
                  <div className="flex items-center text-xs bg-gray-100 rounded-full px-3 py-1 text-gray-600">
                    {lab.status} <span className="ml-2 text-[10px]">▾</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="px-4 sm:px-6 py-4 border-t flex flex-col sm:flex-row gap-3 items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <select className="text-sm border border-gray-200 rounded-md px-2 py-1">
                <option>13</option>
                <option>25</option>
                <option>50</option>
              </select>
              <span>Items per page</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-2 py-1 border border-gray-200 rounded-md">{`<`}</button>
              <div className="text-sm text-gray-400 px-2">1</div>
              <button className="px-2 py-1 border border-gray-200 rounded-md">{`>`}</button>
            </div>
          </div>
        </div>

        {/* bottom spacer */}
        <div className="h-8" />
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          aria-modal="true"
          role="dialog"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="w-[90%] max-w-md bg-white rounded-xl shadow-2xl border border-gray-100 p-5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setIsModalOpen(false)}
              aria-label="Close"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200"
            >
              ×
            </button>

            <h3 className="text-sm font-medium text-[#111827] mb-3">Ophthalmologist</h3>

            {/* Form */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Template Name</label>
                <input
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">MRP (for lab test)</label>
                <div className="flex items-center gap-2">
                  <input
                    value={mrp}
                    onChange={(e) => setMrp(e.target.value)}
                    inputMode="numeric"
                    className="flex-1 text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
                    placeholder="0"
                  />
                  <div className="text-sm px-3 py-2 border border-gray-300 rounded-md bg-gray-50">INR</div>
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Remarks/Notes</label>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md h-20 resize-none focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-2">Upload Template</label>
                <div className="flex items-center">
                  <label
                    htmlFor="template-upload"
                    className="w-full text-sm border border-gray-300 px-3 py-2 rounded-md text-center cursor-pointer bg-white"
                  >
                    {file ? file.name : "Upload Template"}
                  </label>
                  <input
                    id="template-upload"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <button
                onClick={clearAll}
                className="flex-1 px-4 py-2 border border-[#0b73ff] text-[#0b73ff] rounded-md text-sm bg-white"
              >
                Clear All
              </button>
              <button
                onClick={saveForm}
                className="flex-1 px-4 py-2 bg-[#0b73ff] text-white rounded-md text-sm"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
