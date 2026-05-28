import React from 'react'
import { Home, SquarePen , Trash2 } from "lucide-react"
function Address() {
  return (
     <div className="flex items-start justify-between border border-[#f2f2f2] rounded-3xl bg-[#F9FAFB] p-6">
          {/* Left Content */}
          <div className="flex gap-4">
            {/* Icon */}
            <div className="flex p-2 w-auto h-fit items-center justify-center bg-[#B3D9CE] rounded-md"
            >
              <Home className="h-4 w-4 text-[#016A4D]" />
            </div>
    
            {/* Address Info */}
            <div>
              <div className="mb-1 flex items-center gap-3">
                <h3 className="text-[16px] font-medium text-[#1F2937]">
                  Home
                </h3>
    
                <span
                  className="
                    flex justify-center items-center
                    rounded-md
                    border
                    border-[#E5E7EB]
                    bg-white
                    px-3
                    py-1
                    text-[12px]
                    font-medium
                    text-[#4B5563]
                  "
                >
                  Default
                </span>
              </div>
    
              <p className=" text-[14px] leading-relaxed text-[#4B5563]">
                Flat 301, Sunshine Apartments, MG Road
                <br />
                Mumbai, Maharashtra 400001
                <br />
                India
              </p>
            </div>
          </div>
    
          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              className="
                flex items-center justify-center
                rounded-xl p-3 border bg-white
                transition-all hover:bg-gray-50
              "
            >
              <SquarePen className="h-4 w-4 text-[#1F2937]" />
            </button>
    
            <button
              className="
                flex items-center justify-center
                rounded-xl p-3 border bg-white
                transition-all hover:bg-red-50
              "
            >
              <Trash2 className="h-5 w-5 text-[#FF4D4F]" />
            </button>
          </div>
        </div>
  )
}

export default Address
