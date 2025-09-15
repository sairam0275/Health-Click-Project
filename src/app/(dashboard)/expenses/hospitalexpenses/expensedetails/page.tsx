"use client";
import React, { useState } from "react";
import { FiBell } from "react-icons/fi";

interface Expense {
  id: number;
  note: string;
  date: string;
  modeOfPayment: string;
  amount: string;
  receiptLink: string;
}

const expensesData: Expense[] = [
  { id: 1, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Cash", amount: "₹5000 /-", receiptLink: "#" },
  { id: 2, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Bank Transfer", amount: "₹5000 /-", receiptLink: "#" },
  { id: 3, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Check", amount: "₹5000 /-", receiptLink: "#" },
  { id: 4, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Online Payment", amount: "₹5000 /-", receiptLink: "#" },
  { id: 5, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Cash", amount: "₹5000 /-", receiptLink: "#" },
  { id: 6, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Cash", amount: "₹5000 /-", receiptLink: "#" },
  { id: 7, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Cash", amount: "₹5000 /-", receiptLink: "#" },
  { id: 8, note: "xxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Cash", amount: "₹5000 /-", receiptLink: "#" },
  { id: 9, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Cash", amount: "₹5000 /-", receiptLink: "#" },
  { id: 10, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Cash", amount: "₹5000 /-", receiptLink: "#" },
  { id: 11, note: "xxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Cash", amount: "₹5000 /-", receiptLink: "#" },
  { id: 12, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxvxxxxxxx", date: "05/04/2025", modeOfPayment: "Cash", amount: "₹5000 /-", receiptLink: "#" },
  { id: 13, note: "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", date: "05/04/2025", modeOfPayment: "Cash", amount: "₹5000 /-", receiptLink: "#" },
];

const ExpenseDetails: React.FC = () => {
  const [active, setActive] = useState<boolean>(true);

  return (
    <div className="bg-[#F7F8FA] min-h-screen flex flex-col p-3 sm:p-6 font-sans text-[#232323]">
      {/* Breadcrumb and Header */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg">Expense Details</h2>
          <nav className="text-gray-400 text-sm mt-1">
            Hospital Expenses &gt;{" "}
            <span className="text-gray-600">Expense Details</span>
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

      {/* User Card */}
      <div className="bg-white rounded-[8px] shadow-md p-4 sm:p-6 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <p className="text-[13px] font-normal text-[#232323]">Dakota Carter</p>
          <p className="text-[12px] font-normal text-[#858585] mt-1">Plumber</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-normal text-[#858585]">
          <span>Active</span>
          <label className="inline-flex relative items-center cursor-pointer">
            <input
              type="checkbox"
              checked={active}
              onChange={() => setActive(!active)}
              className="sr-only peer"
            />
            <div className="w-11 h-5 bg-[#d2d6db] rounded-full peer peer-checked:bg-[#7AECBC] transition duration-300"></div>
            <div className="absolute left-[2px] top-[2px] w-4 h-4 bg-white rounded-full border border-[#e5e7eb] peer-checked:translate-x-6 transition-transform"></div>
          </label>
        </div>
      </div>

      {/* Expense Table */}
      <div className="overflow-x-auto bg-white rounded-[8px] shadow-md p-4 sm:p-6">
        <table className="min-w-full border-collapse border-separate border-spacing-y-3 text-sm">
          <thead>
            <tr className="text-[10px] sm:text-xs md:text-sm font-normal text-[#858585] border-b border-[#E5E7EB]">
              <th className="text-left pl-2 sm:pl-4 py-2">Sl.No</th>
              <th className="text-left py-2">Note</th>
              <th className="text-left py-2">Date</th>
              <th className="text-left py-2">Mode of Payment</th>
              <th className="text-left py-2">Amount</th>
              <th className="text-left py-2">Receipt</th>
              <th className="text-left py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {expensesData.map((expense) => (
              <tr
                key={expense.id}
                className="text-[11px] sm:text-xs md:text-sm text-[#4B5563] border-b border-[#E5E7EB] align-top"
              >
                <td className="pl-2 sm:pl-4 py-[10px]">{expense.id}</td>
                {/* Wrap note and allow ellipsis */}
                <td className="py-[10px] max-w-[250px] sm:max-w-[350px] truncate">
                  {expense.note}
                </td>
                <td className="py-[10px] whitespace-nowrap">{expense.date}</td>
                <td className="py-[10px] whitespace-nowrap">{expense.modeOfPayment}</td>
                <td className="py-[10px] whitespace-nowrap">{expense.amount}</td>
                <td className="py-[10px]">
                  <a href={expense.receiptLink} className="text-[#2563EB] underline">
                    View file
                  </a>
                </td>
                <td className="py-[10px]">
                  <button
                    type="button"
                    className="bg-[#E6E7E8] rounded-[4px] px-3 py-1 text-[10px] sm:text-xs font-normal text-[#858585] cursor-default"
                    disabled
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseDetails;
