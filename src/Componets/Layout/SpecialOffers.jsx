
import Container from "/src/Componets/Common/Container";
import Flex from "/src/Componets/Common/Flex";
import Product from "/src/Componets/Common/products";
import product9 from "/src/assets/product9.png";
import product10 from "/src/assets/product10.png";
import product11 from "/src/assets/product11.png";
import product12 from "/src/assets/product12.png";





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

        <div className="py-10">
            <Container>
                <h2 className="text-[#262626] text-[35px] font-bold mb-5">Special Offers</h2>
             {/* <Flex> */}
                <div className="block ">
                    <SlickSlider {...settings}>
                        <Product productImg={product9} badgeName={"New"} productTitle={"Basic Crew Neck Tee"} productColor={"Black"} />
                        <Product productImg={product10} badgeName={"10% OFF"} productTitle={"Basic Crew Neck Teet "} productColor={"Black"} />
                        <Product productImg={product11} badgeName={"5% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                        <Product productImg={product12} badgeName={"20% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                        <Product productImg={product9} badgeName={"New"} productTitle={"Basic Crew Neck Tee"} productColor={"Black"} />
                        <Product productImg={product10} badgeName={"10% OFF"} productTitle={"Basic Crew Neck Teet "} productColor={"Black"} />
                        <Product productImg={product11} badgeName={"5% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                        <Product productImg={product12} badgeName={"20% OFF"} productTitle={"Basic Crew Neck Tee "} productColor={"Black"} />
                    </SlickSlider>
                </div>
                {/* </Flex> */}
            </Container>
        </div>

    
  );
}

export default NewArrivals;
