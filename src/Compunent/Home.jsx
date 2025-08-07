import React from 'react'
import Navebar from '../page/Navebar'
import Container from './Container'
import Banner from '../page/Banner'
import Product from '../page/Product'
import Productt from './Productt'
import Apidata2 from './Apidata2'
import AddSection from './AddSection'
import SpecialOffers from './SpecialOffers'
import Footer from './Footer'




const Home = () => {
  return (
    <>
      <Navebar />
      <Banner />
      <Product />
      <Productt />
      <Apidata2 />
      {/* <AddSection /> */}
      <SpecialOffers />
     <Footer/>
    </>

  )
}

export default Home