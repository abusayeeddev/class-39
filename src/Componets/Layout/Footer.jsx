import React from 'react'
import Container from '/src/Componets/Common/Container'
import Flex from '/src/Componets/Common/Flex'
import Images from '/src/Componets/Common/Images'
import logo from '/src/assets/Logo .png'
import { Link } from 'react-router-dom'


function Footer() {
  return (
   <div className="bg-[#F5F5F3]">
      <Container>
        <Flex className={`py-12.5`}>
          <div className="w-[20%] text-left pl-20 ">
            <h3 className="text-[18px] text-textclr font-bold mb-5">Menu</h3>
            <ul className="flex flex-col gap-5 text-left">
              <li>
                <Link
                  to="/"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  Contact
                </Link>

              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  Contact
                </Link>
                
              </li>
            </ul>
          </div>

          <div className="w-[20%] text-left pl-20 ">
            <h3 className="text-[18px] text-textclr font-bold mb-5">SHOP</h3>
            <ul className="flex flex-col gap-5 text-left">
              <li>
                <Link
                  to="/"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  Category 1
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  Category 2
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  Category 3
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                 Category 4
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                 Category 5
                </Link>
              </li>
            </ul>
          </div>

          <div className="w-[20%] text-left pl-20">
            <h3 className="text-[18px] text-textclr font-bold mb-5">HELP</h3>
            <ul className="flex flex-col gap-5 text-left">
              <li>
                <Link
                  to="/"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                  Special E-shop
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                 Shipping
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[14px] text-[#6D6D6D] font-bold hover:text-[#262626] duration-300"
                >
                 Secure Payments
                </Link>
              </li>
            </ul>
          </div>

          <div className="w-[20%] text-left" >
            <h3 className="text-[18px] text-textclr font-bold mb-5 -mt-30">01619523372</h3>
            <h4 className="text-[14px] text-[#262626] font-bold pb-5">
              abusayeedkawser04@gmail.com
            </h4>
            <p className="text-[12px] text-[#6D6D6D]">
              575 Crescent Ave. Quakertown, PA 18951
            </p>
          </div>

          <div className="w-[20%] ">
            <Link to={"/"}>
              <Images className={` -mt-30`} src={logo} />
            </Link>

          </div>
        </Flex>
      </Container>
    </div>
  )
}

export default Footer
