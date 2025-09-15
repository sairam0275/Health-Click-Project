"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import Logo from "../assets/unsplash_aku1z5F7Q6Y.png";
import { GoDotFill, GoLink } from "react-icons/go";
import { LuLayoutDashboard } from "react-icons/lu";
import { IoPeopleOutline, IoHomeOutline } from "react-icons/io5";
import { CiSettings, CiLogout } from "react-icons/ci";
import { FaRegFileAlt } from "react-icons/fa";

// Sidebar menu data
interface SubMenu {
  title: string;
  href?: string;
  subItems?: SubMenu[];
  icon?: React.ReactNode;
}

interface Section {
  sectionTitle: string;
  items: SubMenu[];
}

const sidebarSections: Section[] = [
  {
    sectionTitle: "Pages",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: <LuLayoutDashboard /> },
      { title: "All Patients", href: "/patients", icon: <IoPeopleOutline /> },
      { title: "All Employees", href: "/employes", icon: <IoHomeOutline /> },
      { title: "EHR Template", href: "/ehrtemplate", icon: <GoLink /> },
      {
        title: "Pharmacy",
        icon: <FaRegFileAlt />,
        subItems: [
          {
            title: "Medical Item Inventory",
            href: "/pharmacy/medicalitem",
            icon: <GoDotFill />,
          },
          {
            title: "Medicine Inventory",
            href: "/pharmacy/medicineinventory",
            icon: <GoDotFill />,
          },
          {
            title: "Medical Suppliers",
            href: "/pharmacy/medicalsuppliers",
            icon: <GoDotFill />,
          },
        ],
      },
      {
        title: "Expenses",
        icon: <FaRegFileAlt />,
        subItems: [
          {
            title: "Hospital Expenses",
            href: "/expenses/hospitalexpenses",
            icon: <GoDotFill />,
          },
          {
            title: "Staff Salary",
            href: "/expenses/staffsalary",
            icon: <GoDotFill />,
          },
        ],
      },
      { title: "Insurance Providers", href: "/insurance", icon: <GoLink /> },
      { title: "Campaigns", href: "/campaign", icon: <GoLink /> },
      {
        title: "Hospital Settings",
        icon: <FaRegFileAlt />,
        subItems: [
          {
            title: "Branches",
            href: "/hospital/branches",
            icon: <GoDotFill />,
          },
          {
            title: "Facilities / Labs",
            href: "/hospitalsettings/facilitieslabs",
            icon: <GoDotFill />,
          },
          {
            title: "Rooms / Beds",
            href: "/hospitalsettings/roomsbeds",
            icon: <GoDotFill />,
          },
          {
            title: "Letter Head",
            href: "/hospitalsettings/letterhead",
            icon: <GoDotFill />,
          },
          {
            title: "Consent Form",
            href: "/hospital/consent",
            icon: <GoDotFill />,
          },
          {
            title: "Message Settings",
            href: "/hospital/messages",
            icon: <GoDotFill />,
          },
          {
            title: "Treatment Package",
            href: "/hospital/treatments",
            icon: <GoDotFill />,
          },
        ],
      },
    ],
  },
  {
    sectionTitle: "Others",
    items: [
      {
        title: "Role and Privilege",
        href: "/roleandprivilege",
        icon: <CiSettings />,
      },
      { title: "Admin Settings", href: "/adminsettings", icon: <CiSettings /> },
      { title: "Logout", href: "/signup", icon: <CiLogout /> },
    ],
  },
];

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false); // mobile menu toggle
  const [openMenus, setOpenMenus] = useState<string[]>([]); // submenu toggle

  const toggleMenu = (key: string) => {
    setOpenMenus((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  return (
    <>
      {/* ===================
          Mobile Navbar
      =================== */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white shadow flex items-center justify-between h-16 px-4  ">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src={Logo} alt="Health Click" width={32} height={32} />
          <span className="font-semibold text-gray-700">Health Click</span>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-md focus:outline-none"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden fixed top-16 left-0 right-0 bg-white border-t shadow-lg z-100 max-h-[80vh] overflow-y-auto ">
          <nav className="p-4 space-y-4">
            {sidebarSections.map((section) => (
              <div key={section.sectionTitle}>
                <h3 className="text-xs font-semibold uppercase text-gray-400 mb-2">
                  {section.sectionTitle}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item) =>
                    item.subItems ? (
                      <li key={item.title}>
                        <button
                          onClick={() => toggleMenu(item.title)}
                          className="flex justify-between items-center w-full px-3 py-2 rounded-md text-gray-700 hover:bg-[#252525] hover:text-white"
                          aria-expanded={openMenus.includes(item.title)}
                        >
                          <span className="flex items-center gap-2">
                            {item.icon}
                            {item.title}
                          </span>
                          {openMenus.includes(item.title) ? (
                            <ChevronDown size={16} />
                          ) : (
                            <ChevronRight size={16} />
                          )}
                        </button>
                        {openMenus.includes(item.title) && (
                          <ul className="ml-6 mt-1 space-y-1">
                            {item.subItems.map((sub) => (
                              <li key={sub.title}>
                                <Link
                                  href={sub.href || "#"}
                                  className="flex items-center gap-2 px-3 py-1 text-sm text-gray-600 rounded-md hover:bg-[#252525] hover:text-white"
                                >
                                  {sub.icon && (
                                    <span className="text-xs">{sub.icon}</span>
                                  )}
                                  <span>{sub.title}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ) : (
                      <li key={item.title}>
                        <Link
                          href={item.href || "#"}
                          className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-[#252525] hover:text-white"
                        >
                          {item.icon}
                          {item.title}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      )}

      {/* ===================
          Desktop Sidebar
      =================== */}
      <aside className="hidden md:flex md:flex-col md:fixed md:inset-y-0 md:left-0 md:w-64 bg-white border-r shadow">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 px-4 border-b">
          <Image src={Logo} alt="Health Click" width={32} height={32} />
          <span className="font-semibold text-gray-700">Health Click</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-4">
          {sidebarSections.map((section) => (
            <div key={section.sectionTitle} className="mb-4">
              <h3 className="px-3 py-1 text-xs font-semibold uppercase text-gray-400">
                {section.sectionTitle}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item) =>
                  item.subItems ? (
                    <li key={item.title}>
                      <button
                        onClick={() => toggleMenu(item.title)}
                        className="flex justify-between items-center w-full px-3 py-2 rounded-md text-gray-700 hover:bg-[#252525] hover:text-white"
                        aria-expanded={openMenus.includes(item.title)}
                      >
                        <span className="flex items-center gap-2">
                          {item.icon}
                          {item.title}
                        </span>
                        {openMenus.includes(item.title) ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                      </button>
                      {openMenus.includes(item.title) && (
                        <ul className="ml-6 mt-1 space-y-1">
                          {item.subItems.map((sub) => (
                            <li key={sub.title}>
                              <Link
                                href={sub.href || "#"}
                                className="flex items-center gap-2 px-3 py-1 text-sm text-gray-600 hover:bg-[#252525] hover:text-white"
                              >
                                {sub.icon && (
                                  <span className="text-xs">{sub.icon}</span>
                                )}
                                <span>{sub.title}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ) : (
                    <li key={item.title}>
                      <Link
                        href={item.href || "#"}
                        className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-[#252525] hover:text-white"
                      >
                        {item.icon}
                        {item.title}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
