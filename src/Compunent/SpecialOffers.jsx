import React from 'react'
import Container from './Container'
import Offers from '../assets/Product_1.png'
import Offers1 from '../assets/Product_2.png'
import Offers2 from '../assets/Product_3.png'
import Offers3 from '../assets/Product_4.png'
const SpecialOffers = () => {
    return (
        <>
            <section>
                <Container>
                     <div><h2 className='font-bold text-[39px]'>Special Offers</h2></div>
                    <div className='flex  my-14 '>
                       
                        <div className=''>
                            <div className='border-2 border-amber-100 mx-1 cursor-pointer hover:border-8 hover:border-b-blue-50'><a target='_blank' href=""> <img src={Offers} alt="" /></a></div>
                        </div>
                        <div>
                            <div className='border-2 border-amber-100 mx-1 cursor-pointer hover:border-8 hover:border-b-blue-50'><a target='_blank' href=""> <img src={Offers1} alt="" /></a></div>
                        </div>
                        <div>
                            <div className='border-2 border-amber-100 mx-1 cursor-pointer hover:border-8 hover:border-b-blue-50'> <a target='_blank' href=""> <img src={Offers2} alt="" /></a></div>
                        </div>
                        <div>
                            <div className='border-2 border-amber-100 mx-1 cursor-pointer hover:border-8 hover:border-b-blue-50'> <a target='_blank' href=""> <img src={Offers3} alt="" /></a></div>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    )
}

export default SpecialOffers
