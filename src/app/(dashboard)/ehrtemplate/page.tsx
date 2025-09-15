"use client";
import React, { useState } from "react";
import { FiBell } from "react-icons/fi";

type Med = {
  name: string;
  strength: string;
  intakeMorning: string;
  intakeNoon: string;
  intakeNight: string;
  duration: string;
  durationType: "Days" | "Weeks" | "Months";
  salt: string;
  instructions: string;
  food: "" | "Before" | "After";
};

const complaintData = [
  {
    template: "Pain",
    created: "12 Aug 2022",
    description:
      "AntibioAntibioticAntibiotic Antibiotic Antibiotic Antibiotic Antibiotic AntibioticAntibioticAntibiotictics",
    status: "Active",
  },
  {
    template: "Pain",
    created: "12 Aug 2022",
    description:
      "AntibioAntibioticAntibiotic Antibiotic Antibiotic Antibiotic Antibiotic AntibioticAntibioticAntibiotictics",
    status: "Active",
  },
  {
    template: "Pain",
    created: "12 Aug 2022",
    description:
      "AntibioAntibioticAntibiotic Antibiotic Antibiotic Antibiotic Antibiotic AntibioticAntibioticAntibiotictics",
    status: "Active",
  },
  {
    template: "Pain",
    created: "12 Aug 2022",
    description:
      "AntibioAntibioticAntibiotic Antibiotic Antibiotic Antibiotic Antibiotic AntibioticAntibioticAntibiotictics",
    status: "Active",
  },
  {
    template: "Pain",
    created: "12 Aug 2022",
    description:
      "AntibioAntibioticAntibiotic Antibiotic Antibiotic Antibiotic Antibiotic AntibioticAntibioticAntibiotictics",
    status: "Active",
  },
  {
    template: "Pain",
    created: "12 Aug 2022",
    description:
      "AntibioAntibioticAntibiotic Antibiotic Antibiotic Antibiotic Antibiotic AntibioticAntibioticAntibiotictics",
    status: "Active",
  },
  {
    template: "Pain",
    created: "12 Aug 2022",
    description:
      "AntibioAntibioticAntibiotic Antibiotic Antibiotic Antibiotic Antibiotic AntibioticAntibioticAntibiotictics",
    status: "Active",
  },
  {
    template: "Pain",
    created: "12 Aug 2022",
    description:
      "AntibioAntibioticAntibiotic Antibiotic Antibiotic Antibiotic Antibiotic AntibioticAntibioticAntibiotictics",
    status: "Active",
  },
];

const vitalData = [
  {
    title: "Blood Level",
    units: "Level",
    created: "12 Aug 2022",
    status: "Active",
  },
  ...Array(6).fill({
    title: "Sugar Level",
    units: "Gram",
    created: "12 Aug 2022",
    status: "Active",
  }),
];

const MedicineData = [
  {
    MedicineName: "Paracetamol",
    Type: "Tablet",
    Strength:
      "AntibioAntibioticAntibiotic Antibiotic Antibiotic Antibiotic Antibiotic AntibioticAntibioticAntibiotictics",
    Createdon: "26-08-2004",
    Category: "Antibiotic",
    Manufacturer: "-",
    Status: "Active",
  },
];

const MedicineTemplateData = [
  {
    Template: "Paracetamol",
    Created: "26-08-2004",
    MedicinesInside: "Antibiotic",
    status: "Active",
  },
];

const DischargeSummaryData = [
  {
    template: "Fever",
    created: "12 Aug 2025",
    description: "Admitted because of fever and discharged on 12 Aug 2025",
    status: "Active",
  },
];

const TreatmentPlan = [
  {
    template: "Cough",
    created: "12 Aug 2025",
    description: "Admitted because of fever and discharged on 12 Aug 2025",
    status: "Active",
  },
];

const AdviceData = [
  {
    template: "Eat Healthy food",
    created: "12 Aug 2025",
    description: "Admitted because of fever and discharged on 12 Aug 2025",
    status: "Active",
  },
];

const EHRTemplatePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(1);

  const [language, setLanguage] = useState("English");
  const [medicineType, setMedicineType] = useState("");
  const [dosageUnit, setDosageUnit] = useState("");
  const [routeAdministration, setRouteAdministration] = useState("");
  const [durationType, setDurationType] = useState("");
  const [intake, setIntake] = useState("");
  const [beforeFood, setBeforeFood] = useState(false);
  const [afterFood, setAfterFood] = useState(false);

  // Reason
  const complaints = [
    "Fever",
    "Cough",
    "Headache",
    "Tooth Pain",
    "Back Pain",
    "Nausea",
    "Breathlessness",
    "Rash",
    "Dizziness",
    "Sore Throat",
  ];
  const [complaintSearch, setComplaintSearch] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState<string>("");
  const [complaintDetails, setComplaintDetails] = useState("");

  // Vital
  const vitalOptions = [
    "Blood Level",
    "Sugar Level",
    "Weight",
    "Pulse",
    "Temperature",
    "SPO2",
  ];
  const [vitalSearch, setVitalSearch] = useState("");
  const [vitals, setVitals] = useState({
    bloodLevel: "",
    bloodUnit: "mg/dL",
    sugarLevel: "",
    sugarUnit: "mg/dL",
    weight: "",
    weightUnit: "kg",
    pulse: "",
    pulseUnit: "bpm",
    temperature: "",
    tempUnit: "°C",
    spo2: "",
    spo2Unit: "%",
    notes: "",
  });

  // Test report
  const [testName, setTestName] = useState("");
  const [analysisResult, setAnalysisResult] = useState("");

  const initialMed: Med = {
    name: "",
    strength: "100 mg",
    intakeMorning: "",
    intakeNoon: "",
    intakeNight: "",
    duration: "",
    durationType: "Days",
    salt: "",
    instructions: "",
    food: "",
  };
  const [medicines, setMedicines] = useState<Med[]>([{ ...initialMed }]);

  const addMedicine = () => setMedicines((p) => [...p, { ...initialMed }]);
  const removeMedicine = (idx: number) =>
    setMedicines((p) => p.filter((_, i) => i !== idx));
  const updateMed = <K extends keyof Med>(idx: number, key: K, value: Med[K]) =>
    setMedicines((p) =>
      p.map((m, i) => (i === idx ? { ...m, [key]: value } : m))
    );

  // Advice
  const adviceTemplates = [
    "Bed rest",
    "Drink plenty of water",
    "Avoid cold food",
    "Follow up after 7 days",
    "Warm saline gargle",
  ];
  const [adviceSearch, setAdviceSearch] = useState("");
  const [adviceDetails, setAdviceDetails] = useState("");
  const [showHistory, setShowHistory] = useState(false);

  // New template modal state
  const [newTemplateName, setNewTemplateName] = useState("");
  const [newTemplateDescription, setNewTemplateDescription] = useState("");

  // Clear & Save
  const clearPrescription = () => {
    setLanguage("English");
    setSelectedComplaint("");
    setComplaintSearch("");
    setComplaintDetails("");
    setVitalSearch("");
    setVitals({
      bloodLevel: "",
      bloodUnit: "mg/dL",
      sugarLevel: "",
      sugarUnit: "mg/dL",
      weight: "",
      weightUnit: "kg",
      pulse: "",
      pulseUnit: "bpm",
      temperature: "",
      tempUnit: "°C",
      spo2: "",
      spo2Unit: "%",
      notes: "",
    });
    setTestName("");
    setAnalysisResult("");
    setMedicines([{ ...initialMed }]);
    setAdviceSearch("");
    setAdviceDetails("");
  };

  const savePrescription = () => {
    const payload = {
      language,
      reason: { complaint: selectedComplaint, details: complaintDetails },
      vitals,
      testReport: { testName, analysisResult },
      medicines,
      advice: adviceDetails,
    };
    console.log("Prescription payload:", payload);
    alert("Prescription saved");
  };

  // Clear new template modal inputs
  const clearNewTemplate = () => {
    setNewTemplateName("");
    setNewTemplateDescription("");
  };

  // Save new template (for now just alert and clear inputs)
  const saveNewTemplate = () => {
    if (!newTemplateName.trim()) {
      alert("Please enter a template name.");
      return;
    }
    alert(
      `New template saved:\nName: ${newTemplateName}\nDescription: ${newTemplateDescription}`
    );
    clearNewTemplate();
    setShowHistory(false);
  };

  return (
    <div className="min-h-screen flex flex-col  font-sans text-sm text-gray-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 px-4 sm:px-6">
        <h2 className="text-gray-600 font-semibold text-base mb-2 sm:mb-0">EHR Template</h2>
        <div className="flex items-center space-x-4 text-gray-600 text-xs font-semibold">
          <button title="Notification" className="hover:text-gray-900">
            <FiBell size={18} />
          </button>
          <div className="text-right">
            <p className="font-semibold text-gray-900">Welcome, Admin</p>
            <p className="text-xs text-gray-500 mt-0.5">Thu, 11 Sep 2025</p>
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <nav className="flex flex-wrap border-b border-gray-300 bg-gray-200 rounded-t-md overflow-x-auto">
        {[
          { id: 1, title: "Complaint" },
          { id: 2, title: "Vital" },
          { id: 3, title: "Medicine" },
          { id: 4, title: "Medicine Template" },
          { id: 5, title: "Discharge Summary" },
          { id: 6, title: "Prescription Template" },
          { id: 7, title: "Treatment Plan" },
          { id: 8, title: "Advice" },
        ].map(({ id, title }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center text-xs sm:text-sm px-3 py-3 transition-colors whitespace-nowrap ${
              activeTab === id
                ? "bg-white border-t border-x border-gray-300 text-gray-800 font-semibold"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <span
              className={`mr-2 w-6 h-6 flex items-center justify-center rounded-full text-xs font-medium ${
                activeTab === id
                  ? "bg-gray-700 text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {id}
            </span>
            {title}
          </button>
        ))}
      </nav>

      {/* Content Area */}
      <div className="bg-white shadow-md rounded-md overflow-hidden mx-auto w-full max-w-6xl border border-gray-200">
        {/* Header for each tab */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-200 px-4 sm:px-6 py-3 font-medium text-gray-800 space-y-2 sm:space-y-0">
          {activeTab === 1 && (
            <>
              <div className="flex items-center space-x-2">
                <span>Complaint Templates</span>
                <span className="text-gray-600">
                  Total - {complaintData.length}
                </span>
              </div>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search"
                  className="border border-gray-300 rounded px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-auto"
                />
                <button
                  className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-blue-700 transition whitespace-nowrap"
                  onClick={() => setShowHistory(true)}
                >
                  + Add New Template
                </button>
              </div>
            </>
          )}

          {activeTab === 2 && (
            <>
              <div className="flex items-center space-x-2">
                <span>Vital</span>
                <span className="text-gray-600">Total - {vitalData.length}</span>
              </div>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search"
                  className="border border-gray-300 rounded px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-auto"
                />
                <button
                  className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-blue-700 transition whitespace-nowrap"
                  onClick={() => setShowHistory(true)}
                >
                  + Add New
                </button>
              </div>
            </>
          )}

          {activeTab === 3 && (
            <>
              <div className="flex items-center space-x-2">
                <span>Medicine</span>
                <span className="text-gray-600">
                  Total - {MedicineData.length}
                </span>
              </div>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search"
                  className="border border-gray-300 rounded px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-auto"
                />
                <button
                  className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-blue-700 transition whitespace-nowrap"
                  onClick={() => setShowHistory(true)}
                >
                  + Add New Medicine
                </button>
              </div>
            </>
          )}

          {activeTab === 4 && (
            <>
              <div className="flex items-center space-x-2">
                <span>Medicine Templates</span>
                <span className="text-gray-600">
                  Total - {MedicineTemplateData.length}
                </span>
              </div>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search"
                  className="border border-gray-300 rounded px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-auto"
                />
                <button
                  className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-blue-700 transition whitespace-nowrap"
                  onClick={() => setShowHistory(true)}
                >
                  + Add New Template
                </button>
              </div>
            </>
          )}

          {activeTab === 5 && (
            <>
              <div className="flex items-center space-x-2">
                <span>Discharge Summary</span>
                <span className="text-gray-600">
                  Total - {DischargeSummaryData.length}
                </span>
              </div>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search"
                  className="border border-gray-300 rounded px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-auto"
                />
                <button
                  className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-blue-700 transition whitespace-nowrap"
                  onClick={() => setShowHistory(true)}
                >
                  + Add New Template
                </button>
              </div>
            </>
          )}

          {activeTab === 7 && (
            <>
              <div className="flex items-center space-x-2">
                <span>Treatment Plan</span>
                <span className="text-gray-600">
                  Total - {TreatmentPlan.length}
                </span>
              </div>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search"
                  className="border border-gray-300 rounded px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-auto"
                />
                <button
                  className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-blue-700 transition whitespace-nowrap"
                  onClick={() => setShowHistory(true)}
                >
                  + Add New Template
                </button>
              </div>
            </>
          )}

          {activeTab === 8 && (
            <>
              <div className="flex items-center space-x-2">
                <span>Advice</span>
                <span className="text-gray-600">Total - {AdviceData.length}</span>
              </div>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search"
                  className="border border-gray-300 rounded px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-auto"
                />
                <button
                  className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded hover:bg-blue-700 transition whitespace-nowrap"
                  onClick={() => setShowHistory(true)}
                >
                  + Add New Template
                </button>
              </div>
            </>
          )}
        </div>

        {/* Table Content */}
        {/* Complaints Tab */}
        {activeTab === 1 && (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs text-left text-gray-600">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-100">
                  <th className="py-2 px-6">Template Name</th>
                  <th className="py-2 px-6">Created On</th>
                  <th className="py-2 px-6">Description</th>
                  <th className="py-2 px-6">Action</th>
                  <th className="py-2 px-6">Status</th>
                </tr>
              </thead>
              <tbody>
                {complaintData.map(
                  ({ template, created, description, status }, idx) => (
                    <tr
                      key={idx}
                      className={`hover:bg-gray-200 ${
                        idx === 0 ? "font-semibold" : ""
                      } even:bg-gray-50`}
                    >
                      <td className="py-2 px-6 truncate">{template}</td>
                      <td className="py-2 px-6">{created}</td>
                      <td className="py-2 px-6 truncate">{description}</td>
                      <td className="py-2 px-6 text-blue-600 hover:underline cursor-pointer">
                        Edit
                      </td>
                      <td className="py-2 px-6">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold select-none ${
                            status === "Active"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Vitals Tab */}
        {activeTab === 2 && (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs text-left text-gray-600">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-100">
                  <th className="py-2 px-6">Title</th>
                  <th className="py-2 px-6">Units</th>
                  <th className="py-2 px-6">Created On</th>
                  <th className="py-2 px-6">Action</th>
                  <th className="py-2 px-6">Status</th>
                </tr>
              </thead>
              <tbody>
                {vitalData.map(({ title, units, created, status }, idx) => (
                  <tr
                    key={idx}
                    className={`hover:bg-gray-200 ${
                      idx === 0 ? "font-semibold" : ""
                    } even:bg-gray-50`}
                  >
                    <td className="py-2 px-6 truncate">{title}</td>
                    <td className="py-2 px-6">{units}</td>
                    <td className="py-2 px-6">{created}</td>
                    <td className="py-2 px-6 text-blue-600 hover:underline cursor-pointer">
                      Edit
                    </td>
                    <td className="py-2 px-6">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold select-none ${
                          status === "Active"
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Medicines Tab */}
        {activeTab === 3 && (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs text-left text-gray-600">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-100">
                  <th className="py-2 px-6">Medicine Name</th>
                  <th className="py-2 px-6">Type</th>
                  <th className="py-2 px-6">Strength</th>
                  <th className="py-2 px-6">Created On</th>
                  <th className="py-2 px-6">Category</th>
                  <th className="py-2 px-6">Manufacturer</th>
                  <th className="py-2 px-6">Action</th>
                  <th className="py-2 px-6">Status</th>
                </tr>
              </thead>
              <tbody>
                {MedicineData.map(
                  (
                    {
                      MedicineName,
                      Type,
                      Strength,
                      Createdon,
                      Category,
                      Manufacturer,
                      Status,
                    },
                    idx
                  ) => (
                    <tr
                      key={idx}
                      className={`hover:bg-gray-200 ${
                        idx === 0 ? "font-semibold" : ""
                      } even:bg-gray-50`}
                    >
                      <td className="py-2 px-6 truncate">{MedicineName}</td>
                      <td className="py-2 px-6">{Type}</td>
                      <td className="py-2 px-6 truncate">{Strength}</td>
                      <td className="py-2 px-6">{Createdon}</td>
                      <td className="py-2 px-6">{Category}</td>
                      <td className="py-2 px-6 truncate">{Manufacturer}</td>
                      <td className="py-2 px-6">
                        <button className="px-3 py-1 border border-blue-400 text-blue-600 text-xs rounded hover:bg-blue-50">
                          Edit
                        </button>
                      </td>
                      <td className="py-2 px-6">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold select-none ${
                            Status === "Active"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {Status}
                        </span>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Medicine template */}
        {activeTab === 4 && (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs text-left text-gray-600">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-100">
                  <th className="py-2 px-6">Template Name</th>
                  <th className="py-2 px-6">Created On</th>
                  <th className="py-2 px-6">Medicines Inside</th>
                  <th className="py-2 px-6">Action</th>
                  <th className="py-2 px-6">Status</th>
                </tr>
              </thead>
              <tbody>
                {MedicineTemplateData.map(
                  ({ Template, Created, MedicinesInside, status }, idx) => (
                    <tr
                      key={idx}
                      className={`hover:bg-gray-200 ${
                        idx === 0 ? "font-semibold" : ""
                      } even:bg-gray-50`}
                    >
                      <td className="py-2 px-6 truncate">{Template}</td>
                      <td className="py-2 px-6">{Created}</td>
                      <td className="py-2 px-6 truncate">{MedicinesInside}</td>
                      <td className="py-2 px-6 text-blue-600 hover:underline cursor-pointer">
                        Edit
                      </td>
                      <td className="py-2 px-6">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold select-none ${
                            status === "Active"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Discharge Summary */}
        {activeTab === 5 && (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs text-left text-gray-600">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-100">
                  <th className="py-2 px-6">Title</th>
                  <th className="py-2 px-6">Created On</th>
                  <th className="py-2 px-6">Description</th>
                  <th className="py-2 px-6">Action</th>
                  <th className="py-2 px-6">Status</th>
                </tr>
              </thead>
              <tbody>
                {DischargeSummaryData.map(
                  ({ template, created, description, status }, idx) => (
                    <tr
                      key={idx}
                      className={`hover:bg-gray-200 ${
                        idx === 0 ? "font-semibold" : ""
                      } even:bg-gray-50`}
                    >
                      <td className="py-2 px-6 truncate">{template}</td>
                      <td className="py-2 px-6">{created}</td>
                      <td className="py-2 px-6 truncate">{description}</td>
                      <td className="py-2 px-6 text-blue-600 hover:underline cursor-pointer">
                        Edit
                      </td>
                      <td className="py-2 px-6">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold select-none ${
                            status === "Active"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Prescription Template (Tab 6) */}
        {activeTab === 6 && (
          <div className="p-4 sm:p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-200px)]">
            {/* Header row (title + language) */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
              <h2 className="text-sm font-semibold">Prescription Template</h2>
              <div className="flex items-center gap-2">
                <span className="text-xs">Prescription Language</span>
                <select
                  className="border border-gray-300 rounded px-2 py-1 text-xs"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option>English</option>
                  <option>हिन्दी</option>
                  <option>తెలుగు</option>
                  <option>தமிழ்</option>
                </select>
              </div>
            </div>

            {/* 1) Reason for Consultation */}
            <div className="bg-white rounded-md shadow p-4">
              <h3 className="text-sm font-medium mb-3">
                Reason for Consultation
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Left: Complaint list with search */}
                <div>
                  <div className="relative mb-2">
                    <input
                      value={complaintSearch}
                      onChange={(e) => setComplaintSearch(e.target.value)}
                      placeholder="Search"
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="border border-gray-300 rounded h-40 overflow-y-auto">
                    {complaints
                      .filter((c) =>
                        c.toLowerCase().includes(complaintSearch.toLowerCase())
                      )
                      .map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setSelectedComplaint(c)}
                          className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 ${
                            selectedComplaint === c
                              ? "bg-gray-100 font-medium"
                              : ""
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                  </div>
                </div>
                {/* Right: Details textarea */}
                <textarea
                  value={complaintDetails}
                  onChange={(e) => setComplaintDetails(e.target.value)}
                  placeholder="Placeholder"
                  className="border border-gray-300 rounded px-3 py-2 text-sm h-40"
                />
              </div>
            </div>

            {/* 2) Vital Diagnosis */}
            <div className="bg-white rounded-md shadow p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium">Vital Diagnosis</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Left: Inputs list (search + scroll) */}
                <div>
                  <input
                    value={vitalSearch}
                    onChange={(e) => setVitalSearch(e.target.value)}
                    placeholder="Inputs"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-2"
                  />
                  <div className="border border-gray-300 rounded h-40 overflow-y-auto">
                    {vitalOptions
                      .filter((v) =>
                        v.toLowerCase().includes(vitalSearch.toLowerCase())
                      )
                      .map((v) => (
                        <div
                          key={v}
                          className="px-3 py-2 text-sm border-b last:border-0"
                        >
                          {v}
                        </div>
                      ))}
                  </div>
                </div>

                {/* Right: Details grid */}
                <div className="border border-gray-300 rounded p-3">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {/* Blood Level */}
                    <div>
                      <label className="block text-xs mb-1">Blood Level</label>
                      <input
                        value={vitals.bloodLevel}
                        onChange={(e) =>
                          setVitals({ ...vitals, bloodLevel: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                      <select
                        value={vitals.bloodUnit}
                        onChange={(e) =>
                          setVitals({ ...vitals, bloodUnit: e.target.value })
                        }
                        className="mt-1 w-full border border-gray-300 rounded px-2 py-1 text-xs"
                      >
                        <option>mg/dL</option>
                        <option>mmol/L</option>
                      </select>
                    </div>

                    {/* Sugar Level */}
                    <div>
                      <label className="block text-xs mb-1">Sugar Level</label>
                      <input
                        value={vitals.sugarLevel}
                        onChange={(e) =>
                          setVitals({ ...vitals, sugarLevel: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                      <select
                        value={vitals.sugarUnit}
                        onChange={(e) =>
                          setVitals({ ...vitals, sugarUnit: e.target.value })
                        }
                        className="mt-1 w-full border border-gray-300 rounded px-2 py-1 text-xs"
                      >
                        <option>mg/dL</option>
                        <option>mmol/L</option>
                      </select>
                    </div>

                    {/* Weight */}
                    <div>
                      <label className="block text-xs mb-1">Weight</label>
                      <input
                        value={vitals.weight}
                        onChange={(e) =>
                          setVitals({ ...vitals, weight: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                      <select
                        value={vitals.weightUnit}
                        onChange={(e) =>
                          setVitals({ ...vitals, weightUnit: e.target.value })
                        }
                        className="mt-1 w-full border border-gray-300 rounded px-2 py-1 text-xs"
                      >
                        <option>kg</option>
                        <option>lb</option>
                      </select>
                    </div>

                    {/* Pulse */}
                    <div>
                      <label className="block text-xs mb-1">Pulse</label>
                      <input
                        value={vitals.pulse}
                        onChange={(e) =>
                          setVitals({ ...vitals, pulse: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                      <select
                        value={vitals.pulseUnit}
                        onChange={(e) =>
                          setVitals({ ...vitals, pulseUnit: e.target.value })
                        }
                        className="mt-1 w-full border border-gray-300 rounded px-2 py-1 text-xs"
                      >
                        <option>bpm</option>
                      </select>
                    </div>

                    {/* Temperature */}
                    <div>
                      <label className="block text-xs mb-1">Temperature</label>
                      <input
                        value={vitals.temperature}
                        onChange={(e) =>
                          setVitals({ ...vitals, temperature: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                      <select
                        value={vitals.tempUnit}
                        onChange={(e) =>
                          setVitals({ ...vitals, tempUnit: e.target.value })
                        }
                        className="mt-1 w-full border border-gray-300 rounded px-2 py-1 text-xs"
                      >
                        <option>°C</option>
                        <option>°F</option>
                      </select>
                    </div>

                    {/* SPO2 */}
                    <div>
                      <label className="block text-xs mb-1">SPO2</label>
                      <input
                        value={vitals.spo2}
                        onChange={(e) =>
                          setVitals({ ...vitals, spo2: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                      <select
                        value={vitals.spo2Unit}
                        onChange={(e) =>
                          setVitals({ ...vitals, spo2Unit: e.target.value })
                        }
                        className="mt-1 w-full border border-gray-300 rounded px-2 py-1 text-xs"
                      >
                        <option>%</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="mt-3 col-span-full">
                    <label className="block text-xs mb-1">Notes</label>
                    <textarea
                      value={vitals.notes}
                      onChange={(e) =>
                        setVitals({ ...vitals, notes: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm h-20"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3) Test Report Needed */}
            <div className="bg-white rounded-md shadow p-4">
              <h3 className="text-sm font-medium mb-3">Test Report Needed</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 text-sm"
                >
                  <option value="">Select Test</option>
                  <option>Blood Test</option>
                  <option>X-Ray</option>
                  <option>MRI</option>
                  <option>Thyroid Profile</option>
                </select>
                <textarea
                  value={analysisResult}
                  onChange={(e) => setAnalysisResult(e.target.value)}
                  placeholder="Analysis Result"
                  className="border border-gray-300 rounded px-3 py-2 text-sm h-24"
                />
              </div>
            </div>

            {/* 4) Medicine Template */}
            <div className="bg-white rounded-md shadow p-4">
              <h3 className="text-sm font-medium mb-4">Medicine Template</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <input
                  placeholder="Search"
                  className="border border-gray-300 rounded px-3 py-2 text-sm"
                />
                <select className="border border-gray-300 rounded px-3 py-2 text-sm">
                  <option>Select Template</option>
                  <option>Fever Pack</option>
                  <option>Cold & Cough</option>
                </select>
              </div>

              <div className="space-y-4">
                {medicines.map((m, idx) => (
                  <div key={idx} className="border border-gray-300 rounded p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">
                        {idx + 1}. {m.name || "Medicine"}
                      </span>
                      {medicines.length > 1 && (
                        <button
                          onClick={() => removeMedicine(idx)}
                          className="text-red-500 text-xs"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
                      {/* Name */}
                      <div className="col-span-1 md:col-span-2">
                        <label className="block text-xs mb-1">Medicine</label>
                        <input
                          value={m.name}
                          onChange={(e) =>
                            updateMed(idx, "name", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                        />
                      </div>

                      {/* Strength */}
                      <div>
                        <label className="block text-xs mb-1">Strength</label>
                        <select
                          value={m.strength}
                          onChange={(e) =>
                            updateMed(idx, "strength", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                        >
                          <option>100 mg</option>
                          <option>250 mg</option>
                          <option>500 mg</option>
                        </select>
                      </div>

                      {/* Intake (Morning Noon Night) */}
                      <div>
                        <label className="block text-xs mb-1">
                          Intake (Morning - Noon - Night)
                        </label>
                        <div className="flex gap-2">
                          <input
                            value={m.intakeMorning}
                            onChange={(e) =>
                              updateMed(idx, "intakeMorning", e.target.value)
                            }
                            className="w-10 border border-gray-300 rounded px-2 py-1 text-sm"
                          />
                          <input
                            value={m.intakeNoon}
                            onChange={(e) =>
                              updateMed(idx, "intakeNoon", e.target.value)
                            }
                            className="w-10 border border-gray-300 rounded px-2 py-1 text-sm"
                          />
                          <input
                            value={m.intakeNight}
                            onChange={(e) =>
                              updateMed(idx, "intakeNight", e.target.value)
                            }
                            className="w-10 border border-gray-300 rounded px-2 py-1 text-sm"
                          />
                        </div>
                      </div>

                      {/* Duration + Type */}
                      <div>
                        <label className="block text-xs mb-1">Duration</label>
                        <div className="flex gap-2">
                          <input
                            value={m.duration}
                            onChange={(e) =>
                              updateMed(idx, "duration", e.target.value)
                            }
                            className="w-14 border border-gray-300 rounded px-2 py-1 text-sm"
                          />
                          <select
                            value={m.durationType}
                            onChange={(e) =>
                              updateMed(
                                idx,
                                "durationType",
                                e.target.value as Med["durationType"]
                              )
                            }
                            className="border border-gray-300 rounded px-2 py-1 text-sm"
                          >
                            <option>Days</option>
                            <option>Weeks</option>
                            <option>Months</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Salt + Instructions */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                      <div>
                        <label className="block text-xs mb-1">
                          Enter Salt Name
                        </label>
                        <input
                          value={m.salt}
                          onChange={(e) =>
                            updateMed(idx, "salt", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs mb-1">
                          Instructions
                        </label>
                        <textarea
                          value={m.instructions}
                          onChange={(e) =>
                            updateMed(idx, "instructions", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm h-20"
                        />
                      </div>
                    </div>

                    {/* Food radio */}
                    <div className="flex items-center gap-6 mt-3">
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="radio"
                          checked={m.food === "Before"}
                          onChange={() => updateMed(idx, "food", "Before")}
                        />
                        Before Food
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="radio"
                          checked={m.food === "After"}
                          onChange={() => updateMed(idx, "food", "After")}
                        />
                        After Food
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3">
                <button
                  type="button"
                  onClick={addMedicine}
                  className="px-3 py-2 text-xs border border-blue-400 text-blue-600 rounded hover:bg-blue-50"
                >
                  + Add Medicine
                </button>
              </div>
            </div>

            {/* 5) Advice */}
            <div className="bg-white rounded-md shadow p-4">
              <h3 className="text-sm font-medium mb-3">Advice</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Left: list */}
                <div>
                  <input
                    value={adviceSearch}
                    onChange={(e) => setAdviceSearch(e.target.value)}
                    placeholder="Search"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-2"
                  />
                  <div className="border border-gray-300 rounded h-40 overflow-y-auto">
                    {adviceTemplates
                      .filter((a) =>
                        a.toLowerCase().includes(adviceSearch.toLowerCase())
                      )
                      .map((a) => (
                        <button
                          key={a}
                          type="button"
                          onClick={() =>
                            setAdviceDetails((prev) =>
                              prev ? prev + "\n" + a : a
                            )
                          }
                          className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                        >
                          {a}
                        </button>
                      ))}
                  </div>
                </div>

                {/* Right: details */}
                <textarea
                  value={adviceDetails}
                  onChange={(e) => setAdviceDetails(e.target.value)}
                  placeholder="Placeholder"
                  className="border border-gray-300 rounded px-3 py-2 text-sm h-40"
                />
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={clearPrescription}
                className="px-4 py-2 bg-gray-200 text-sm rounded hover:bg-gray-300"
              >
                Clear All
              </button>
              <button
                onClick={savePrescription}
                className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {/* Treatment Plan */}
        {activeTab === 7 && (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs text-left text-gray-600">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-100">
                  <th className="py-2 px-6">Title</th>
                  <th className="py-2 px-6">Created On</th>
                  <th className="py-2 px-6">Description</th>
                  <th className="py-2 px-6">Action</th>
                  <th className="py-2 px-6">Status</th>
                </tr>
              </thead>
              <tbody>
                {TreatmentPlan.map(
                  ({ template, created, description, status }, idx) => (
                    <tr
                      key={idx}
                      className={`hover:bg-gray-200 ${
                        idx === 0 ? "font-semibold" : ""
                      } even:bg-gray-50`}
                    >
                      <td className="py-2 px-6 truncate">{template}</td>
                      <td className="py-2 px-6">{created}</td>
                      <td className="py-2 px-6 truncate">{description}</td>
                      <td className="py-2 px-6 text-blue-600 hover:underline cursor-pointer">
                        Edit
                      </td>
                      <td className="py-2 px-6">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold select-none ${
                            status === "Active"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Advice Tab */}
        {activeTab === 8 && (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs text-left text-gray-600">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-100">
                  <th className="py-2 px-6">Title</th>
                  <th className="py-2 px-6">Created On</th>
                  <th className="py-2 px-6">Description</th>
                  <th className="py-2 px-6">Action</th>
                  <th className="py-2 px-6">Status</th>
                </tr>
              </thead>
              <tbody>
                {AdviceData.map(
                  ({ template, created, description, status }, idx) => (
                    <tr
                      key={idx}
                      className={`hover:bg-gray-200 ${
                        idx === 0 ? "font-semibold" : ""
                      } even:bg-gray-50`}
                    >
                      <td className="py-2 px-6 truncate">{template}</td>
                      <td className="py-2 px-6">{created}</td>
                      <td className="py-2 px-6 truncate">{description}</td>
                      <td className="py-2 px-6 text-blue-600 hover:underline cursor-pointer">
                        Edit
                      </td>
                      <td className="py-2 px-6">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold select-none ${
                            status === "Active"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center px-4 sm:px-6 py-3 bg-gray-50 border-t border-gray-200 text-gray-600 text-xs font-medium space-y-2 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <select className="border border-gray-300 rounded px-2 py-1">
              {[10, 25, 50].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
            <span>Items per page</span>
          </div>
          <div className="space-x-1">
            <button className="px-2 py-1 hover:bg-gray-300 rounded">
              {"<"}
            </button>
            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                className={`px-2 py-1 rounded ${
                  page === 1 ? "bg-gray-300 font-semibold" : ""
                }`}
              >
                {page}
              </button>
            ))}
            <button className="px-2 py-1 hover:bg-gray-300 rounded">
              {">"}
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {activeTab === 1 && showHistory && (
        <div className="fixed inset-0  bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-[600px] max-h-[80vh] overflow-y-auto relative p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Complaint Templates</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                &#x2715;
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Template Name
                </label>
                <input
                  type="text"
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  placeholder="Template Name"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Description
                </label>
                <textarea
                  value={newTemplateDescription}
                  onChange={(e) => setNewTemplateDescription(e.target.value)}
                  placeholder="Type here..."
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm h-32"
                />
              </div>
              <div className="flex justify-between">
                <button
                  onClick={clearNewTemplate}
                  className="px-4 py-2 border border-gray-400 rounded text-sm hover:bg-gray-100"
                >
                  Clear All
                </button>
                <button
                  onClick={saveNewTemplate}
                  className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 2 && showHistory && (
        <div className="fixed inset-0 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-[600px] max-h-[80vh] overflow-y-auto relative p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Vital</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                &#x2715;
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  placeholder="Blood level"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Units
                </label>
                <textarea
                  value={newTemplateDescription}
                  onChange={(e) => setNewTemplateDescription(e.target.value)}
                  placeholder="Gram"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm h-32"
                />
              </div>
              <div className="flex justify-between">
                <button
                  onClick={clearNewTemplate}
                  className="px-4 py-2 border border-gray-400 rounded text-sm hover:bg-gray-100"
                >
                  Clear All
                </button>
                <button
                  onClick={saveNewTemplate}
                  className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 3 && showHistory && (
        <div className="fixed inset-0  bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-6xl max-h-[80vh] overflow-y-auto relative p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Medicine / Drugs</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                &#x2715;
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left */}
              <div className="col-span-1 md:col-span-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Medicine Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue="Paracetamol"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    placeholder="Paracetamol"
                  />
                </div>
                <div>
                  <label className="block text-xs mb-1">Medicine Type</label>
                  <select
                    value={medicineType}
                    onChange={(e) => setMedicineType(e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  >
                    <option value="">
                      Eg: Tablet, Syrup, Injection, Ointment, Drops, Capsule
                    </option>
                    <option value="tablet">Tablet</option>
                    <option value="syrup">Syrup</option>
                    <option value="injection">Injection</option>
                    <option value="ointment">Ointment</option>
                    <option value="drops">Drops</option>
                    <option value="capsule">Capsule</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs mb-1">Dosage Unit</label>
                  <select
                    value={dosageUnit}
                    onChange={(e) => setDosageUnit(e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  >
                    <option value="">Eg: mg, ml</option>
                    <option value="mg">mg</option>
                    <option value="ml">ml</option>
                    <option value="units">units</option>
                  </select>
                </div>
              </div>

              {/* Middle */}
              <div className="col-span-1 md:col-span-5 space-y-4 border-l md:border-r border-gray-200 pl-6 pr-6">
                <div>
                  <label className="block text-xs mb-1">Generic Name</label>
                  <input
                    type="text"
                    defaultValue="Antibiotic"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    placeholder="Antibiotic"
                  />
                </div>
                <div>
                  <label className="block text-xs mb-1">Strength / Composition</label>
                  <input
                    type="text"
                    placeholder="Eg: 500mg, 5ml"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs mb-1">Route of Administration</label>
                  <select
                    value={routeAdministration}
                    onChange={(e) => setRouteAdministration(e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  >
                    <option value="">
                      Eg: Oral, IV, IM, Topical, Inhalation, Sublingual
                    </option>
                    <option value="oral">Oral</option>
                    <option value="iv">IV</option>
                    <option value="im">IM</option>
                    <option value="topical">Topical</option>
                    <option value="inhalation">Inhalation</option>
                    <option value="sublingual">Sublingual</option>
                  </select>
                </div>
              </div>

              {/* Right */}
              <div className="col-span-1 md:col-span-2 space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Duration <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Eg; 1"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Duration Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={durationType}
                    onChange={(e) => setDurationType(e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  >
                    <option value="">day(s)</option>
                    <option value="day">day(s)</option>
                    <option value="week">week(s)</option>
                    <option value="month">month(s)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs mb-1">
                    Intake (Morning - Noon - Night)
                  </label>
                  <select
                    value={intake}
                    onChange={(e) => setIntake(e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  >
                    <option value="1-1-0">1 - 1 - 0</option>
                    <option value="1-0-0">1 - 0 - 0</option>
                    <option value="0-1-1">0 - 1 - 1</option>
                  </select>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 text-xs">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={beforeFood}
                      onChange={() => setBeforeFood(!beforeFood)}
                    />
                    Before Food
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={afterFood}
                      onChange={() => setAfterFood(!afterFood)}
                    />
                    After Food
                  </label>
                </div>
                <div>
                  <label className="block text-xs mb-1">Instructions</label>
                  <textarea
                    placeholder="Enter any additional info here.."
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm h-24"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-4 mt-6">
              <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded text-sm hover:bg-blue-50">
                Clear
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 4 && showHistory && (
        <div className="fixed inset-0 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-[1000px] max-h-[80vh] overflow-y-auto relative">
            <div className="flex justify-between items-center border-b px-6 py-4">
              <h2 className="text-lg font-semibold">Medicine Template</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                &#x2715;
              </button>
            </div>
            <div className="flex flex-col md:flex-row">
              {/* Left Sidebar */}
              <div className="w-full md:w-1/3 border-b md:border-r p-4">
                <div className="flex flex-col sm:flex-row items-center gap-2 mb-3">
                  <input
                    type="text"
                    placeholder="Paracetamol"
                    className="w-full border rounded px-3 py-2 text-sm"
                  />
                  <button className="px-3 py-2 border rounded text-sm w-full sm:w-auto">
                    Filter
                  </button>
                </div>
                <ul className="border rounded h-[200px] md:h-[420px] overflow-y-auto text-sm">
                  {[
                    "Actemra",
                    "Calcitriol",
                    "Haldol",
                    "Lantus",
                    "Metformin",
                    "Nesium",
                    "Oxycodone",
                    "Prednisone",
                    "Quetiapine",
                    "Ritalin",
                    "Seroquel",
                    "Tramadol",
                    "Zoloft",
                  ].map((med) => (
                    <li
                      key={med}
                      className="px-3 py-2 hover:bg-blue-50 cursor-pointer"
                    >
                      {med}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Content */}
              <div className="w-full md:w-2/3 p-6 overflow-y-auto h-auto md:h-[500px]">
                {/* Department & Template Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm mb-1">Department</label>
                    <select className="w-full border rounded px-3 py-2 text-sm">
                      <option>General</option>
                      <option>Cardiology</option>
                      <option>Neurology</option>
                      <option>Orthopedics</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Template Name</label>
                    <input
                      type="text"
                      placeholder="Cough"
                      className="w-full border rounded px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                {/* Medicine Entries */}
                {[1, 2].map((num) => (
                  <div key={num} className="mb-6 border-b pb-4">
                    <h3 className="font-medium mb-4">{num}. Cosine</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                      <div>
                        <label className="block text-xs mb-1">Strength</label>
                        <select className="w-full border rounded px-2 py-2 text-sm">
                          <option>100 mg</option>
                          <option>250 mg</option>
                          <option>500 mg</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs mb-1">
                          Intake (Morning - Noon - Night)
                        </label>
                        <input
                          type="text"
                          placeholder="1 - 1 - 0"
                          className="w-full border rounded px-2 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs mb-1">Duration</label>
                        <input
                          type="number"
                          placeholder="2"
                          className="w-full border rounded px-2 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs mb-1">
                          Duration Type
                        </label>
                        <select className="w-full border rounded px-2 py-2 text-sm">
                          <option>Day(s)</option>
                          <option>Week(s)</option>
                        </select>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="block text-xs mb-1">Instructions</label>
                      <textarea
                        placeholder="Type instructions here..."
                        className="w-full border rounded px-3 py-2 text-sm"
                      />
                    </div>

                    <div className="flex gap-6 text-sm">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" /> Before Food
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" /> After Food
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-4 px-6 py-4 border-t">
              <button
                onClick={() => setShowHistory(false)}
                className="px-5 py-2 border rounded-md text-sm"
              >
                Cancel
              </button>
              <button className="px-5 py-2 bg-blue-600 text-white rounded-md text-sm">
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 5 && showHistory && (
        <div className="fixed inset-0  bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-[600px] max-h-[80vh] overflow-y-auto relative p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Discharge Summary</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                &#x2715;
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  placeholder="placeholder"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Description
                </label>
                <textarea
                  value={newTemplateDescription}
                  onChange={(e) => setNewTemplateDescription(e.target.value)}
                  placeholder="Type here"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm h-32"
                />
              </div>
              <div className="flex justify-between">
                <button
                  onClick={clearNewTemplate}
                  className="px-4 py-2 border border-gray-400 rounded text-sm hover:bg-gray-100"
                >
                  Clear All
                </button>
                <button
                  onClick={saveNewTemplate}
                  className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 7 && showHistory && (
        <div className="fixed inset-0  bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-[600px] max-h-[80vh] overflow-y-auto relative p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Treatment Plan</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                &#x2715;
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  placeholder="placeholder"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Description
                </label>
                <textarea
                  value={newTemplateDescription}
                  onChange={(e) => setNewTemplateDescription(e.target.value)}
                  placeholder="Type here"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm h-32"
                />
              </div>
              <div className="flex justify-between">
                <button
                  onClick={clearNewTemplate}
                  className="px-4 py-2 border border-gray-400 rounded text-sm hover:bg-gray-100"
                >
                  Clear All
                </button>
                <button
                  onClick={saveNewTemplate}
                  className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 8 && showHistory && (
        <div className="fixed inset-0  bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-[600px] max-h-[80vh] overflow-y-auto relative p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Advice</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="p-1 hover:bg-gray-200 rounded-full"
              >
                &#x2715;
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Template Name
                </label>
                <input
                  type="text"
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  placeholder="placeholder"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Description
                </label>
                <textarea
                  value={newTemplateDescription}
                  onChange={(e) => setNewTemplateDescription(e.target.value)}
                  placeholder="Type here"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm h-32"
                />
              </div>
              <div className="flex justify-between">
                <button
                  onClick={clearNewTemplate}
                  className="px-4 py-2 border border-gray-400 rounded text-sm hover:bg-gray-100"
                >
                  Clear All
                </button>
                <button
                  onClick={saveNewTemplate}
                  className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EHRTemplatePage;