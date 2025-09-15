import React from 'react'
import { FiBell } from 'react-icons/fi'

export default function page() {
  return (
     <div className="min-h-screen bg-[#f3f5f8]">
        <header className="mb-6 flex flex-col sm:flex-row justify-between items-center">
                  <div>
                    <h2 className="font-semibold text-gray-800 text-lg">Rooms/Beds</h2>
                    <nav className="text-gray-400 text-sm mt-1">
                      Hospital Settings &gt;{" "}
                      <span className="text-gray-600">Rooms/Beds</span>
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

                <div className='flex justify-center items-center h-96'>

                <h1 className="text-gray-400 text-[25px] font-bold mb-4">Hold</h1>
                </div>


     </div>
  )
}
