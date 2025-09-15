// app/campaigns/page.tsx
"use client";

import React, { useState } from "react";
import { CiSettings } from "react-icons/ci";
import { FiBell } from "react-icons/fi";

export default function CampaignsPage() {
  const [campaignTitle, setCampaignTitle] = useState("Health Checkup");
  const [messageSender, setMessageSender] = useState("Support Staff");
  const [template, setTemplate] = useState<string>("Template");
  const [campaignType, setCampaignType] = useState<string>("Announcement");
  const [scheduleDate, setScheduleDate] = useState<string>("2025-05-14");
  const [scheduleTime, setScheduleTime] = useState<string>("09:00");
  const [recipients, setRecipients] = useState<string>("All Patients");
  const [sendEmail, setSendEmail] = useState<boolean>(true);
  const [sendSMS, setSendSMS] = useState<boolean>(false);
  const [sendWhatsapp, setSendWhatsapp] = useState<boolean>(false);

  const maxTitle = 100;
  const maxSender = 11;
  const maxContent = 160;

  const [messageText, setMessageText] = useState<string>("");

  return (
    <div className="min-h-screen bg-[#f3f5f8] flex items-start justify-center py-4 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="font-semibold text-gray-800 text-lg">Campaigns</h2>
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

        {/* Top Action Buttons */}
        <div className="mb-6 flex flex-wrap gap-3 justify-between items-center">
          <h2 className="text-[20px] font-medium text-[#1f2937]"></h2>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="bg-[#1f6feb] text-white px-3 py-1.5 rounded text-sm shadow-sm"
            >
              +Add New Template
            </button>
            <button
              type="button"
              className="bg-white border border-gray-200 text-sm px-3 py-1.5 rounded"
            >
              View History
            </button>
            <button
              type="button"
              className="text-sm text-black px-3 py-1.5 rounded flex items-center"
            >
              <CiSettings size={16} className="mr-1" />
              Settings
            </button>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 sm:p-8">
            <form>
              {/* Form grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {/* Left Column */}
                <div className="space-y-5">
                  {/* Campaign Title */}
                  <div>
                    <label className="block text-sm text-[#374151] mb-2">
                      Campaign Title
                    </label>
                    <input
                      value={campaignTitle}
                      onChange={(e) =>
                        setCampaignTitle(e.target.value.slice(0, maxTitle))
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#60a5fa]"
                      placeholder="Campaign Title"
                      maxLength={maxTitle}
                    />
                    <div className="text-[11px] text-gray-400 mt-1">
                      Max {maxTitle} Character allowed {campaignTitle.length}/
                      {maxTitle}
                    </div>
                  </div>

                  {/* Message Sender */}
                  <div>
                    <label className="block text-sm text-[#374151] mb-2">
                      Message Sender
                    </label>
                    <input
                      value={messageSender}
                      onChange={(e) =>
                        setMessageSender(e.target.value.slice(0, maxSender))
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#60a5fa]"
                      placeholder="Sender"
                      maxLength={maxSender}
                    />
                    <div className="text-[11px] text-gray-400 mt-1">
                      Max {maxSender} Character allowed {messageSender.length}/
                      {maxSender}
                    </div>
                  </div>

                  {/* Message Content */}
                  <div>
                    <label className="block text-sm text-[#374151] mb-2">
                      Message Content
                    </label>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                      <select
                        value={template}
                        onChange={(e) => setTemplate(e.target.value)}
                        className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full sm:w-40 focus:outline-none"
                      >
                        <option>Template</option>
                        <option>xxxx</option>
                      </select>
                    </div>

                    <textarea
                      value={messageText}
                      onChange={(e) =>
                        setMessageText(e.target.value.slice(0, maxContent))
                      }
                      placeholder="Write message content here..."
                      className="mt-3 w-full h-28 border border-gray-300 rounded-md p-3 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#60a5fa]"
                    />

                    <div className="text-[11px] text-gray-400 mt-1">
                      Max {maxContent} Character allowed {messageText.length}/
                      {maxContent}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-5">
                  {/* Campaign Type */}
                  <div>
                    <label className="block text-sm text-[#374151] mb-2">
                      Campaign Type
                    </label>
                    <select
                      value={campaignType}
                      onChange={(e) => setCampaignType(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#60a5fa]"
                    >
                      <option>Announcement</option>
                      <option>Reminder</option>
                      <option>Promotion</option>
                    </select>
                  </div>

                  {/* Schedule Date */}
                  <div>
                    <label className="block text-sm text-[#374151] mb-2">
                      Schedule Date
                    </label>
                    <input
                      type="date"
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#60a5fa]"
                    />
                  </div>

                  {/* Schedule Time */}
                  <div>
                    <label className="block text-sm text-[#374151] mb-2">
                      Schedule Time
                    </label>
                    <input
                      type="time"
                      value={scheduleTime}
                      onChange={(e) => setScheduleTime(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#60a5fa]"
                    />
                  </div>

                  {/* Recipients */}
                  <div>
                    <label className="block text-sm text-[#374151] mb-2">
                      Recipients
                    </label>
                    <select
                      value={recipients}
                      onChange={(e) => setRecipients(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#60a5fa]"
                    >
                      <option>All Patients</option>
                      <option>Selected Patients</option>
                      <option>Employees</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-8 border-t pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                {/* Left: send channels */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="text-sm text-[#374151] font-medium">
                    Send Campaigns on :
                  </div>
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={sendEmail}
                      onChange={() => setSendEmail(!sendEmail)}
                      className="w-4 h-4"
                    />
                    <span>Email</span>
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={sendSMS}
                      onChange={() => setSendSMS(!sendSMS)}
                      className="w-4 h-4"
                    />
                    <span>SMS</span>
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      checked={sendWhatsapp}
                      onChange={() => setSendWhatsapp(!sendWhatsapp)}
                      className="w-4 h-4"
                    />
                    <span>Whatsapp</span>
                  </label>
                </div>

                {/* Right: buttons */}
                <div className="flex flex-wrap gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setCampaignTitle("");
                      setMessageSender("");
                      setTemplate("Template");
                      setCampaignType("Announcement");
                      setScheduleDate("");
                      setScheduleTime("");
                      setRecipients("All Patients");
                      setMessageText("");
                      setSendEmail(false);
                      setSendSMS(false);
                      setSendWhatsapp(false);
                    }}
                    className="px-4 py-2 border border-[#d1d5db] rounded-md text-sm bg-white w-full sm:w-auto"
                  >
                    Clear All
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#0b73ff] text-white rounded-md text-sm shadow-sm w-full sm:w-auto"
                    onClick={(e) => {
                      e.preventDefault();
                      const payload = {
                        campaignTitle,
                        messageSender,
                        template,
                        messageText,
                        campaignType,
                        scheduleDate,
                        scheduleTime,
                        recipients,
                        channels: {
                          email: sendEmail,
                          sms: sendSMS,
                          whatsapp: sendWhatsapp,
                        },
                      };
                      console.log("submit payload:", payload);
                      alert("Submitted (check console)");
                    }}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="h-6" />
      </div>
    </div>
  );
}
