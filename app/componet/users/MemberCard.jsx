import { SquarePenIcon, Trash2, Phone ,Calendar } from 'lucide-react'
import React from 'react'

function MemberCard() {
  return (
    <div className="flex items-start justify-between border border-[#f2f2f2] rounded-xl bg-[#F9FAFB] p-6">
          {/* Left Content */}
          <div className="flex gap-6 items-start">
 
              <div className='bg-[#155DFC] text-white w-12 h-12 rounded-full flex justify-center items-center'>M</div>
    
            {/* Address Info */}
            <div>
              <div className="">
                <h3 className="text-[16px] font-medium text-[#1F2937]">
                 John Williams
                </h3>
    
                <p
                  className="
                    flex justify-center items-center
                    rounded-sm
        
                    bg-[#f3f3f3]
                    w-fit
                    px-2
                    py-0.5
                    text-[12px]
                    font-medium
                    text-[#4B5563]
                  "
                >
                 Son
                </p>
              </div>
    
              <p className="flex gap-2 items-center text-[14px] leading-relaxed text-[#4A5565]">
               <Phone className='w-4 h-4'/> <span>+1 (555) 111-1112</span>
              </p>
               <p className="flex gap-2 items-center text-[14px] leading-relaxed text-[#4A5565]">
               <Calendar className='w-4 h-4'/> <span>3/20/1988</span>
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
              <SquarePenIcon className="h-4 w-4 text-[#1F2937]" />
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

export default MemberCard
