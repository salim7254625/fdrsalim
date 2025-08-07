import React from 'react'
import Container from '../Compunent/Container'
import Main1 from '../assets/bann.png'
import Main2 from '../assets/ban1.png'
import Main3 from '../assets/ban2.png'

const Product = () => {
  return (
<>
<Container>
<div className='flex mt-16'>
    <div className='w-1/2 mr-6'>
    <div><img src={Main1} alt="" /></div>
    </div>
    <div className='w-1/2'>
    <div>
        <div><img src={Main2} alt="" /></div>
        <div className='mt-3'><img src={Main3} alt="" /></div>
    </div>
    </div>
</div>
</Container>
</>
  )
}

export default Product