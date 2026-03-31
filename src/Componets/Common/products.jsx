import React from 'react'
import Images from '/src/Componets/Common/Images';
import Bedge from '/src/Componets/Common/Bedge';;

const products = ({productImg, badgeName, productTitle, productColor, className}) => {
  return (
    <div className="relative w-75 h-90 rounded-lg shadow-lg ">
      <Images src={productImg} className={`w-full object-cover ${className}`}/> 
      <Bedge badgeName={badgeName} className={`absolute top-3 left-3 `} />
      <h3 className={`text-[#262626] font-bold text-[20px] pl-2`}>{productTitle}</h3>
      <p className={`text-[#767676] text-[16px] pl-3`}>{productColor}</p>
      <div className=""></div>
    </div>
  )
}

export default products
