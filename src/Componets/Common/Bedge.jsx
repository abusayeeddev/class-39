import React from 'react'

const Bedge = ({ badgeName, className }) => {
  return (
     <div className={`bg-[#262626] text-[14px] text-white py-3 text-center w-22.5 ${className}`}>
      {badgeName}
    
    </div>
  )
}

export default Bedge
