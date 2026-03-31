import React from 'react'
import Container from '/src/Componets/Common/Container';
import Images from '/src/Componets/Common/Images';
import { Link } from 'react-router-dom';
import Ads2Img from '/src/assets/Ads_2.png';

const Ads2 = () => {
  return (
    <div className="py-10">
        <Container >
            <Link>
                <Images src={Ads2Img} />
            </Link>
        </Container>
      
    </div>
  )
}

export default Ads2
