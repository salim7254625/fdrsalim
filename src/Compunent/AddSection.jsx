import React from 'react'
import Container from './Container'
import Add from '../assets/Ads.png'
import Add1 from '../assets/add.jpg'
import Add2 from '../assets/add1.jpg'
import Add3 from '../assets/add2.jpg'
import Add4 from '../assets/add3.jpg'
import Slider from 'react-slick'
// import Slider from 'react-slick'

const AddSection = () => {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 2000,
        autoplaySpeed: 2000,
        // nextArrow: <SampleNextArrow />,
        // prevArrow: <SamplePrevArrow />,
    };
    return (
        <>
            <section className='my-15'>
                <Container>
                    <Slider {...settings}>
                        {/* <div className='w-full h-[400px] flex '> */}

                        <div className=''>
                            <img className='w-full h-[500px]' src={Add} alt="" />
                        </div>

                        <div>
                            <img className='w-full h-[500px]' src={Add1} alt="" />
                        </div>
                        <div className=''>
                            <img className='w-full h-[500px]' src={Add} alt="" />
                        </div>
                        <div>
                            <img className='w-full h-[500px]' src={Add2} alt="" />
                        </div>
                        <div>
                            <img className='w-full h-[500px]' src={Add3} alt="" />
                        </div>
                        <div className='w-full'>
                            <img className='w-full h-[500px]' src={Add4} alt="" />
                        </div>
                        {/* </div> */}
                    </Slider>
                </Container>
            </section>
        </>
    )
}
export default AddSection
