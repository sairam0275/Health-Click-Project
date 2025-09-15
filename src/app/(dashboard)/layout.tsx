"use client";

import React from "react";
import Sidebar from "../components/Sidebar";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar handles both desktop (left panel) and mobile (navbar + hamburger) */}
      <Sidebar />

      {/* Content Area */}
      <main className="flex-1 p-4 md:p-6 md:ml-64 mt-16 md:mt-0 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default Layout;
