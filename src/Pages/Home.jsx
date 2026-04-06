import React from 'react'
import Hero from '../Components/Hero'
import LatestCollection from '../Components/LatestCollection'
import BestSeller from '../Components/BestSeller'
import ProductItem from '../Components/ProductItem'
import OurPolicy from '../Components/OurPolicy'
import NewsLetterBox from '../Components/NewsLetterBox'
import Cart from './Cart'

function Home() {
  return (
    <div>
        <Hero/>
        <LatestCollection/>
        <BestSeller/>
        <ProductItem/>
        <OurPolicy/>
        <NewsLetterBox/>
        
    </div>
  )
}

export default Home
