
import { apiData } from './ContextApi'
import React, { useState } from 'react'
import { useContext } from 'react';
import { FaArrowAltCircleLeft, FaArrowAltCircleRight } from 'react-icons/fa';
import Slider from 'react-slick';
import Container from '../Compunent/Container'

function SampleNextArrow(props) {
  const { style, onClick } = props;
  return (
    <div className='lg:w-[50px] w-[30px] lg:h-[50px] h-[30px] border-none rounded-full flex justify-center items-center bg-amber-800 absolute top-[50%] translate-y-[-50%] right-0 z-[1]' onClick={onClick}
    >
      <FaArrowAltCircleRight className='lg:w-[30px] w-[20px] lg:h-[30px] h-[20px] cursor-pointer' />
    </div>
  );
}
function SamplePrevArrow(props) {
  const { style, onClick } = props;
  return (
    <div className='lg:w-[50px] w-[50px] lg:h-[50px] h-[50px]  border-none rounded-full flex justify-center items-center bg-amber-800 absolute top-[50%] translate-y-[-50%] left-0 z-[1]' onClick={onClick}>
      <FaArrowAltCircleLeft className='lg:w-[30px] w-[20px] lg:h-[30px] h-[20px] cursor-pointer ' />
    </div>
  );
}
const Productt = () => {
  let data = useContext(apiData)
  let [apidataa, apisetData] = useState(false)
  let AllProduc = (() => {
    apisetData(!apidataa)
  })
  let dataa = useContext(apiData)
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 2,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };
  return (
    <>
      <section className='my-15'>
        <Container>
          <div>
            <h2 className='font-bold text-[39px]'>New Arrivals</h2>
          </div>
          <Slider {...settings}>
            {
              data.map((item) => (
                <>
                  <div onClick={AllProduc} className='mt-7  w-[98%] h-[370px] ml-1 border-1 border-amber-800 '>
                    <div className=' relative hob'><img className='w-full' src={item.images} alt="" />
                      <h1 className=' abb absolute top-[10px] left-[10px] bg-[#000000] py-2 px-7 text-[#FFF]  '>NEW</h1>
                    </div>
                    <div className='flex justify-between px-5 py-3'>
                      <div>{item.title}</div>
                      <div> {item.price + " " + "$"}</div>
                    </div>
                  </div>
                </>
              ))
            }
          </Slider>
        </Container>
      </section>

      <section>
        {

          apidataa &&
          <div className=' grid grid-cols-3 '>
            {
              data.map((item) => (
                <Container>
                  <div className=' '>
                    <img className='' src={item.images} alt="" />
                    <h1>{item.title}</h1>
                  </div>
                </Container>


              ))
            }
          </div>
        }
      </section>
    </>
  )
}
export default Productt

