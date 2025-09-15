"use client";
import { useState } from "react";
import { FiBell } from "react-icons/fi";

type Patient = {
  id: number;
  name: string;
  opId: string;
  consultingDoctor: string;
  phoneNumber: string;
  department: string;
  branch: string;
};

const patientsData: Patient[] = [
  { id: 1, name: "Dakota Carter", opId: "9348fjr73", consultingDoctor: "Albert Lara", phoneNumber: "+3461050601520", department: "Cardiology", branch: "Madhapur, Hyderabad" },
  { id: 2, name: "Marley Scott", opId: "9348fjr73", consultingDoctor: "Monique Davis", phoneNumber: "+7529078662522", department: "Cardiology", branch: "Jubili Hills, Madhapur" },
  { id: 3, name: "Charlie Lee", opId: "9348fjr73", consultingDoctor: "Jimmy Higgins", phoneNumber: "+4172697006039", department: "Cardiology", branch: "Ameerpet, Madhapur" },
  { id: 4, name: "Hayden Thompson", opId: "9348fjr73", consultingDoctor: "Viola Ramsey", phoneNumber: "+2158266863408", department: "Cardiology", branch: "Madhapur, Hyderabad" },
  { id: 5, name: "Bailey Robinson", opId: "9348fjr73", consultingDoctor: "Adam Rice", phoneNumber: "+9824652929992", department: "Cardiology", branch: "Jubili Hills, Madhapur" },
  { id: 6, name: "Jesse Reddy", opId: "9348fjr73", consultingDoctor: "Kurt Holt", phoneNumber: "+3078114908309", department: "Cardiology", branch: "Ameerpet, Madhapur" },
  { id: 7, name: "Marley Johnson", opId: "9348fjr73", consultingDoctor: "Orville Green", phoneNumber: "+2364588556985", department: "Cardiology", branch: "Madhapur, Hyderabad" },
  { id: 8, name: "Charlie Ahuja", opId: "9348fjr73", consultingDoctor: "Doyle Terry", phoneNumber: "+7560679547928", department: "Cardiology", branch: "Jubili Hills, Madhapur" },
  { id: 9, name: "Dakota Scott", opId: "9348fjr73", consultingDoctor: "Ernest Deleon", phoneNumber: "+1031039103065", department: "Cardiology", branch: "Ameerpet, Madhapur" },
  { id: 10, name: "Jordan Martinez", opId: "9348fjr73", consultingDoctor: "Cornelius Sims", phoneNumber: "+1803830616461", department: "Cardiology", branch: "Madhapur, Hyderabad" },
  { id: 11, name: "Rowan Davis", opId: "9348fjr73", consultingDoctor: "Silvia Hicks", phoneNumber: "+8666340458604", department: "Cardiology", branch: "Jubili Hills, Madhapur" },
  { id: 12, name: "Jesse Parker", opId: "9348fjr73", consultingDoctor: "Charlene Holland", phoneNumber: "+3310752032284", department: "Cardiology", branch: "Ameerpet, Madhapur" },
  { id: 13, name: "Cameron Evans", opId: "9348fjr73", consultingDoctor: "Belinda Lopez", phoneNumber: "+8576616575218", department: "Cardiology", branch: "Madhapur, Hyderabad" },
];

export default function InsuranceProviderDetails() {
  const [active, setActive] = useState(true);
  const [search, setSearch] = useState("");

  const filteredPatients = patientsData.filter((patient) =>
    patient.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen  font-sans text-gray-700">
      {/* Header */}
      <header className="mb-6 flex flex-col sm:flex-row justify-between items-center">
        <div>
          <h2 className="font-semibold text-gray-800 text-lg">Insurance Providers Details</h2>
          <nav className="text-gray-400 text-sm mt-1">
            Insurance Providers &gt; <span className="text-gray-600">Insurance Providers Details</span>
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

      {/* Insurance Provider Card */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 bg-white p-6 rounded-lg shadow-sm">
        <div className="flex items-center space-x-5">
          <div className="w-16 h-16 rounded-full bg-gray-300" />
          <div>
            <h1 className="text-base font-semibold text-gray-900 leading-5">ICICIC</h1>
            <p className="text-xs text-gray-500 mt-1 leading-4">Hyderabad</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs text-gray-400 mt-4 sm:mt-0">
          <span className="text-gray-600 text-xs leading-4">Active</span>
          <span className="text-gray-600 text-xs leading-4">On</span>
          <label htmlFor="toggle-active" className="relative inline-flex items-center cursor-pointer">
            <input
              id="toggle-active"
              type="checkbox"
              className="sr-only peer"
              checked={active}
              onChange={() => setActive(!active)}
            />
            <div className="w-10 h-5 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 transition-colors" />
            <div className="absolute left-[2px] top-[2px] bg-white border border-gray-300 rounded-full w-4 h-4 peer-checked:translate-x-5 peer-checked:border-blue-600 transition-transform" />
          </label>
        </div>
      </div>

      {/* Patients Table */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between mb-4 items-center gap-3">
          <p className="text-xs text-gray-600 font-semibold leading-4">Patients Details</p>
          <p className="text-xs text-gray-600 font-semibold leading-4">Total - 500</p>
          <div className="w-full sm:w-auto sm:max-w-xs">
            <input
              type="text"
              placeholder="Search"
              className="w-full border border-gray-300 rounded-md p-1.5 text-xs leading-5 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-600"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Make table responsive */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-xs leading-4 text-gray-600 border-separate border-spacing-y-1">
            <thead>
              <tr className="text-gray-500 font-semibold">
                <th className="w-8"></th>
                <th className="py-2 px-3 whitespace-nowrap">Patients Name</th>
                <th className="py-2 px-3 whitespace-nowrap">OP ID</th>
                <th className="py-2 px-3 whitespace-nowrap">Consulting Doctor</th>
                <th className="py-2 px-3 whitespace-nowrap">Phone Number</th>
                <th className="py-2 px-3 whitespace-nowrap">Department</th>
                <th className="py-2 px-3 whitespace-nowrap">Branch</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient, idx) => (
                <tr
                  key={patient.id}
                  className="hover:bg-gray-200 rounded-lg"
                >
                  <td className="pl-3">
                    <input
                      type="radio"
                      name="patient"
                      className="focus:ring-2 focus:ring-blue-600 cursor-pointer"
                    />
                  </td>
                  <td className="py-2 px-3">{patient.name}</td>
                  <td className="py-2 px-3 flex items-center space-x-2 text-gray-500 cursor-pointer select-none">
                    <span>{patient.opId}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h8M8 13h8M8 9h8M6 21h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </td>
                  <td className="py-2 px-3">{patient.consultingDoctor}</td>
                  <td className="py-2 px-3">{patient.phoneNumber}</td>
                  <td className="py-2 px-3">{patient.department}</td>
                  <td className="py-2 px-3">{patient.branch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
