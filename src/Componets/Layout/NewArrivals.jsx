
import Container from "/src/Componets/Common/Container";
import Flex from "/src/Componets/Common/Flex";
import Product from "/src/Componets/Common/products";
import product1 from "/src/assets/product1.png";
import product2 from "/src/assets/product2.png";
import product3 from "/src/assets/product3.png";
import product4 from "/src/assets/product4.png";
import product5 from "/src/assets/product5.png";
import product6 from "/src/assets/product6.png";
import product7 from "/src/assets/product7.png";
import product8 from "/src/assets/product8.png";




import Slider from "react-slick";   
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const SlickSlider = Slider.default ? Slider.default : Slider;   
const NewArrivals = () => {
    var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 500,
    speed: 1000,
    pauseOnHover: true,

  };

  return (

    <>
        <div className="py-10">
            <Container>
                <h2 className="text-[#262626] text-[35px] font-bold mb-5">New Arrivals</h2>
             {/* <Flex> */}
                <div className="block ">
                    <SlickSlider {...settings}>
                        <Product productImg={product1} badgeName={"New"} productTitle={"Basic Crew Neck Tee"} productColor={"Black"} />
                        <Product productImg={product2} badgeName={"10% OFF"} productTitle={"Basic Crew Neck Teet "} productColor={"Black"} />
                        <Product productImg={product3} badgeName={"5% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                        <Product productImg={product4} badgeName={"20% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                        <Product productImg={product1} badgeName={"New"} productTitle={"Basic Crew Neck Tee"} productColor={"Black"} />
                        <Product productImg={product2} badgeName={"10% OFF"} productTitle={"Basic Crew Neck Teet "} productColor={"Black"} />
                        <Product productImg={product3} badgeName={"5% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                        <Product productImg={product4} badgeName={"20% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                    </SlickSlider>
                </div>
                {/* </Flex> */}
            </Container>
        </div>


        <div className="py-10">
            <Container>
                <h2 className="text-[#262626] text-[35px] font-bold mb-5">Our Bestsellers</h2>
             {/* <Flex> */}
                <div className="block ">
                    <SlickSlider {...settings}>
                        <Product productImg={product5} badgeName={"New"} productTitle={"Basic Crew Neck Tee"} productColor={"Black"} />
                        <Product productImg={product6} badgeName={"10% OFF"} productTitle={"Basic Crew Neck Teet "} productColor={"Black"} />
                        <Product productImg={product7} badgeName={"5% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                        <Product productImg={product8} badgeName={"20% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                        <Product productImg={product5} badgeName={"New"} productTitle={"Basic Crew Neck Tee"} productColor={"Black"} />
                        <Product productImg={product6} badgeName={"10% OFF"} productTitle={"Basic Crew Neck Teet "} productColor={"Black"} />
                        <Product productImg={product7} badgeName={"5% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                        <Product productImg={product8} badgeName={"20% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                    </SlickSlider>
                </div>
                {/* </Flex> */}
            </Container>
        </div>
    </>
  );
}

export default NewArrivals;
