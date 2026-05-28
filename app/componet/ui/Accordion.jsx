import React from 'react'
import { ArrowLeft } from 'lucide-react';
function Accordion({accordionTitle , className}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <ArrowLeft className='text-[#4A5565]'/>
      <span className='text-[14px] text-[#4A5565]'> {accordionTitle}</span>
    </div>
  )
}

export default Accordion
