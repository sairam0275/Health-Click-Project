"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";
import { FiBell } from "react-icons/fi";
import Image from "next/image";

type Gender = "Male" | "Female" | "Other";
type EmploymentType = "Doctor" | "Nurse" | "Admin" | "Other";
type Department = "Cardiology" | "Neurology" | "General" | "Other";
type Specialization = "Nuclear cardiology" | "General" | "Other";
type Shift = "Morning" | "Afternoon" | "Evening" | "Night";
type Availability = "Weekdays" | "Weekends" | "All Days";
type ProofSubmitted = "Aadhar Card" | "Passport" | "Driving License" | "Other";

interface FormData {
  firstName: string;
  lastName: string;
  gender: Gender;
  email: string;
  phone: string;
  dob: string;
  qualification: string;
  employmentType: EmploymentType;
  department: Department;
  specialization: Specialization;
  employeeId: string;
  registrationNumber: string;
  yearsOfExp: string;
  shift: Shift;
  branch: string;
  availability: Availability;
  language: string;
  proofSubmitted: ProofSubmitted;
  doctorTypeGuest: boolean;
  consultationFee: string;
  remarks: string;
}

const initialFormState: FormData = {
  firstName: "",
  lastName: "",
  gender: "Male",
  email: "",
  phone: "",
  dob: "",
  qualification: "",
  employmentType: "Doctor",
  department: "Cardiology",
  specialization: "Nuclear cardiology",
  employeeId: "",
  registrationNumber: "",
  yearsOfExp: "",
  shift: "Morning",
  branch: "Madhapur, Hyderabad",
  availability: "Weekdays",
  language: "",
  proofSubmitted: "Aadhar Card",
  doctorTypeGuest: false,
  consultationFee: "",
  remarks: "",
};

export default function AddNewEmployee() {
  const [formData, setFormData] = useState<FormData>(initialFormState);
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofPreview, setProofPreview] = useState<string | null>(null);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setFormData({ ...formData, [name]: (e.target as HTMLInputElement).checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleProfileImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      setProfileImage(file);
      setProfilePreview(URL.createObjectURL(file));
    } else {
      alert("Only JPEG and PNG images are allowed for Profile Image.");
    }
  };

  const handleProofFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      setProofFile(file);
      setProofPreview(URL.createObjectURL(file));
    } else {
      alert("Only JPEG and PNG images are allowed for Proof File.");
    }
  };

  const clearAll = () => {
    setFormData(initialFormState);
    setProfileImage(null);
    setProfilePreview(null);
    setProofFile(null);
    setProofPreview(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    alert("Form submitted successfully!");
  };

  return (
    <div className="bg-[#F4F5FA] min-h-screen md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-semibold text-lg md:text-xl text-gray-600 mb-2">
          Employee Details
        </h1>
        <div className="flex flex-col md:flex-row justify-between gap-3 md:items-center">
          <div className="text-sm text-gray-500 flex flex-wrap items-center space-x-2">
            <span>Add New Employees</span>
            <span>&gt;</span>
            <span>Employee Details</span>
          </div>
          <div className="flex items-center gap-4">
            <FiBell className="text-gray-600 text-xl" />
            <div className="text-left md:text-right">
              <p className="text-gray-700 font-medium">Welcome, Admin</p>
              <p className="text-sm text-gray-400">Wed, 03 May 2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-md w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        {/* Left & Middle sections */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
          {/* Inputs */}
          {[
            { label: "First Name", id: "firstName", type: "text", placeholder: "Ramesh" },
            { label: "Last Name", id: "lastName", type: "text", placeholder: "Babu" },
            { label: "Gender", id: "gender", type: "select", options: ["Male", "Female", "Other"] },
            { label: "Phone No", id: "phone", type: "tel", placeholder: "9876543210" },
            { label: "Email", id: "email", type: "email", placeholder: "example@mail.com", span: 2 },
            { label: "Age / DOB", id: "dob", type: "date" },
            { label: "Qualification", id: "qualification", type: "text", placeholder: "MBBS" },
            { label: "Employment Type", id: "employmentType", type: "select", options: ["Doctor", "Nurse", "Admin", "Other"] },
            { label: "Department", id: "department", type: "select", options: ["Cardiology", "Neurology", "General", "Other"] },
            { label: "Employee Id", id: "employeeId", type: "text", placeholder: "EMP123" },
            { label: "Specialization", id: "specialization", type: "select", options: ["Nuclear cardiology", "General", "Other"] },
            { label: "Years of Experience", id: "yearsOfExp", type: "number", placeholder: "5" },
            { label: "Shift", id: "shift", type: "select", options: ["Morning", "Afternoon", "Evening", "Night"] },
            { label: "Branch", id: "branch", type: "select", options: ["Madhapur, Hyderabad", "Secunderabad", "Other"] },
            { label: "Availability", id: "availability", type: "select", options: ["Weekdays", "Weekends", "All Days"] },
          ].map((field, idx) => (
            <div key={idx} className={field.span === 2 ? "sm:col-span-2" : ""}>
              <label htmlFor={field.id} className="block text-sm font-semibold text-gray-700 mb-1">
                {field.label}
              </label>
              {field.type === "select" ? (
                <select
                  id={field.id}
                  name={field.id}
                  className="w-full p-2 text-sm border border-gray-300 rounded"
                  value={formData[field.id as keyof FormData] as string}
                  onChange={handleInputChange}
                >
                  {field.options?.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.id}
                  name={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  className="w-full p-2 text-sm border border-gray-300 rounded"
                  value={formData[field.id as keyof FormData] as string}
                  onChange={handleInputChange}
                />
              )}
            </div>
          ))}

          {/* Language */}
          <div className="sm:col-span-2">
            <label htmlFor="language" className="block text-sm font-semibold text-gray-700 mb-1">
              Language
            </label>
            <div className="relative">
              <input
                id="language"
                name="language"
                type="text"
                placeholder="Tamil, Telugu, Kannada"
                className="w-full p-2 pr-10 text-sm border border-gray-300 rounded"
                value={formData.language}
                onChange={handleInputChange}
              />
              <button
                type="button"
                className="absolute right-2 top-2.5 text-blue-600 font-bold text-lg"
                onClick={() => alert("Add language logic here")}
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="lg:col-span-4 flex flex-col space-y-6">
          {/* Profile Image */}
          <div className="border border-gray-300 p-4 rounded flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden mb-2">
              {profilePreview ? (
                <Image src={profilePreview} alt="Profile" width={80} height={80} className="object-cover rounded-full" />
              ) : (
                <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A10 10 0 1118.88 6.196M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              )}
            </div>
            <label htmlFor="profileImage" className="cursor-pointer text-blue-600 hover:underline text-sm font-semibold">
              Upload Profile Image
            </label>
            <input type="file" id="profileImage" accept="image/png, image/jpeg" className="hidden" onChange={handleProfileImageChange} />
            <p className="text-xs text-gray-400 mt-1 text-center">jpeg/png | 600x600</p>
          </div>

          {/* Proof */}
          <div>
            <label htmlFor="proofSubmitted" className="block text-sm font-semibold text-gray-700 mb-1">
              Proof Submitted
            </label>
            <select
              id="proofSubmitted"
              name="proofSubmitted"
              className="w-full p-2 text-sm border border-gray-300 rounded"
              value={formData.proofSubmitted}
              onChange={handleInputChange}
            >
              <option>Aadhar Card</option>
              <option>Passport</option>
              <option>Driving License</option>
              <option>Other</option>
            </select>
          </div>

          <div className="border border-gray-300 p-4 rounded flex flex-col items-center">
            <div className="w-20 h-20 bg-blue-100 flex items-center justify-center overflow-hidden rounded mb-2">
              {proofPreview ? (
                <Image src={proofPreview} alt="Proof" width={80} height={80} className="object-contain" />
              ) : (
                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3.5 7.5M7 4l3.5 3.5M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2v-1" />
                </svg>
              )}
            </div>
            <label htmlFor="proofFile" className="cursor-pointer text-blue-600 hover:underline text-sm font-semibold">
              Upload Proof file
            </label>
            <input type="file" id="proofFile" accept="image/png, image/jpeg" className="hidden" onChange={handleProofFileChange} />
          </div>

          {/* Doctor Type */}
          <div className="flex items-center space-x-3">
            <label htmlFor="doctorTypeGuest" className="text-sm font-semibold text-gray-700">
              Doctor Type ?
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                id="doctorTypeGuest"
                name="doctorTypeGuest"
                className="sr-only peer"
                checked={formData.doctorTypeGuest}
                onChange={handleInputChange}
              />
              <div className="w-10 h-5 bg-gray-300 rounded-full peer-checked:bg-blue-600 transition-colors"></div>
              <div className="absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full shadow transform transition-transform peer-checked:translate-x-5"></div>
            </label>
            <span className="text-xs text-gray-500">{formData.doctorTypeGuest ? "YES" : "NO"}</span>
          </div>

          {/* Consultation Fee */}
          <div>
            <label htmlFor="consultationFee" className="block text-sm font-semibold text-gray-700 mb-1">
              Consultation Fee
            </label>
            <div className="flex">
              <input
                id="consultationFee"
                name="consultationFee"
                type="number"
                placeholder="800"
                className="w-full p-2 text-sm border border-gray-300 rounded-l"
                value={formData.consultationFee}
                onChange={handleInputChange}
              />
              <span className="inline-flex items-center px-3 bg-gray-200 border border-gray-300 rounded-r text-sm">INR</span>
            </div>
          </div>

          {/* Remarks */}
          <div>
            <label htmlFor="remarks" className="block text-sm font-semibold text-gray-700 mb-1">
              Remarks
            </label>
            <textarea
              id="remarks"
              name="remarks"
              placeholder="Type here..."
              className="w-full h-20 p-2 text-sm border border-gray-300 rounded resize-none"
              value={formData.remarks}
              onChange={handleInputChange}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="lg:col-span-12 flex flex-col sm:flex-row justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={clearAll}
            className="px-4 py-2 border border-gray-400 text-gray-700 rounded hover:bg-gray-100 w-full sm:w-auto"
          >
            Clear All
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 w-full sm:w-auto"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
