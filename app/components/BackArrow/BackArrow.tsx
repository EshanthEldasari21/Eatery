import React from 'react'
import { IoIosArrowBack } from "react-icons/io";
import { useRouter } from 'next/navigation';
const BackArrow = () => {
    const router = useRouter();
      const returnHome = () => {
    router.push("/");
  };
  return (
   <button className='arrow' onClick={returnHome} style={{
  padding: "4px 8px",
  backgroundColor: "#cacaca00",
  border: "none",
  color: "rgb(142, 27, 27)",
  fontSize: "25px",
  cursor : "pointer"
}}>
          <IoIosArrowBack />
        </button>
  )
}

export default BackArrow