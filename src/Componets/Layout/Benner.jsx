import React, { useRef } from "react";
import Container from "/src/Componets/Common/Container";
import Flex from "/src/Componets/Common/Flex";
import Images from "/src/Componets/Common/Images";
import bennerImg from "/src/assets/bennerImg.png";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { FaCarSide, FaUndo } from "react-icons/fa";
import { Link } from "react-router-dom";
import { RiNumber2 } from "react-icons/ri";


import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const SlickSlider = Slider.default ? Slider.default : Slider;
const Benner = () => {
  const sliderRef = useRef(null);
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 1500,
    speed: 1000,
    pauseOnHover: true,
  };

  return (
    <>
      {/* Benner slick slider part start  */}

      <div>
        <Container>
          <Flex>
            <div className="w-full h-full overflow-hidden">
              <SlickSlider ref={sliderRef} {...settings}>
                <Images
                  src={bennerImg}
                  alt={bennerImg}
                  className={`w-full object-cover `}
                  id="images"
                />
                <Images
                  src={bennerImg}
                  alt={bennerImg}
                  className={`w-full object-cover `}
                  id="images"
                />
                <Images
                  src={bennerImg}
                  alt={bennerImg}
                  className={`w-full object-cover `}
                  id="images"
                />
                <Images
                  src={bennerImg}
                  alt={bennerImg}
                  className={`w-full object-cover `}
                  id="images"
                />
              </SlickSlider>

              <button
                onClick={() => sliderRef.current.slickPrev()}
                className="absolute left-0 bottom-[30%] text-[30px] text-[#262626] py-1 px-1 rounded-3xl bg-[#6D6D6D]"
              >
                <HiChevronLeft />
              </button>

              <button
                onClick={() => sliderRef.current.slickNext()}
                className="absolute right-0 bottom-[30%] text-[30px] text-[#262626] py-1 px-1 rounded-3xl bg-[#6D6D6D]"
                id="nextArrow"
              >
                <HiChevronRight />
              </button>
            </div>
          </Flex>
        </Container>
      </div>
      {/* Benner slick slider part end  */}

      {/* Information part start */}
      <div className=" py-7.5  border-b border-textclr">
        <Container>
          <Flex className={`justify-between px-5 `}>
            <Link className="flex items-center gap-1 text-[18px] font-bold text-backcolor">
              <RiNumber2 />
              <span className="text-textclr text-[16px] font-medium">
                Two years warranty
              </span>
            </Link>
            <Link className="flex items-center gap-1 text-[18px] font-bold text-backcolor">
              <FaCarSide />
              <span className="text-textclr text-[16px] font-medium">
                Free shipping
              </span>
            </Link>
            <Link className="flex items-center gap-1 text-[18px] font-bold text-backcolor">
              <FaUndo />
              <span className="text-textclr text-[16px] font-medium">
                Return policy in 30 days
              </span>
            </Link>
          </Flex>
        </Container>
      </div>
      {/* Information part end */}
    </>
  );
};

export default Benner;
