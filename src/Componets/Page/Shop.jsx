import React, { useState } from "react";
import Container from "/src/Componets/Common/Container";


const Shop = () => {
  const [count, setCount] = useState(0);
  const Plus =()=>{
    if(count<5){
      setCount(count + 1);
    }
  }
  const Minus =()=>{
    if(count>0){
      setCount(count - 1);
    }
  }

  return (
    <div className="py-20">
      <Container className={`text-center`}>
        <button
          className="bg-teal-700 text-white text-2xl p-4"
          onClick={Minus}
        >
          Minus-
        </button>
        <h3 className="bg-teal-500 text-white text-2xl inline-block p-4">
          {count}
        </h3>
        <button
          className="bg-teal-700 text-white text-2xl p-4"
          onClick={Plus}
        >
          Plus+
        </button>
      </Container>
    </div>
  );
};

export default Shop;
