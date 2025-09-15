import React from 'react'
import Image from 'next/image'
import Logo from "../assets/unsplash_aku1z5F7Q6Y.png"

export default function Navbar() {
  return (
    <>
      <div className="w-full bg-white shadow-sm border-b border-gray-100 p-3 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap">
          <div className="flex items-center space-x-2">
            <Image
              src={Logo} 
              alt="Health Click"
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="text-lg font-semibold text-gray-800 whitespace-nowrap">
              Health Click
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
