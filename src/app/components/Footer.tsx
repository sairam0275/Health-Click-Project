import React from "react";
import vector from "@/app/assets/Vector.png";
import vector2 from "@/app/assets/Vector (2).png";
import vector3 from "@/app/assets/Vector (1).png";
import vector4 from "@/app/assets/Vector.png";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-100 p-2">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 px-6 md:flex-row">
        
        {/* Left Section - Follow us */}
        <div className="flex items-center gap-4">
          <span className="text-gray-600 font-medium">Follow Us On</span>
          <div className="flex gap-3">
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-200 transition"
            >
              <Image src={vector2} alt="Facebook" width={16} height={16} />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-200 transition"
            >
              <Image src={vector3} alt="Instagram" width={16} height={16} />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white hover:bg-gray-200 transition"
            >
              <Image src={vector4} alt="Twitter" width={16} height={16} />
            </a>
          </div>
        </div>

        {/* Right Section - Copyright */}
        <p className="text-sm text-gray-500">© 2025 Health Click.</p>
      </div>
    </footer>
  );
}
