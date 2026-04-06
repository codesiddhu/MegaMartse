import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24'>
      
      <div className='flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        
        {/* Left Section */}
        <div>
          <img src={assets.logo} className='mb-5 w-32' alt="" />
          <p className='w-full md:w-2/3 text-gray-400'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Eveniet voluptatum maxime voluptas tenetur dolorum.
          </p>
        </div>

        {/* Middle Section */}
        <div>
          <h3 className='text-lg font-medium mb-5'>Company</h3>
          <ul className='flex flex-col gap-2 text-gray-400'>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <h3 className='text-lg font-medium mb-5'>Get in Touch</h3>
          <ul className='flex flex-col gap-2 text-gray-400'>
            <li>+91 6303828310</li>
            <li>sreedharroyals632@gmail.com</li>
          </ul>
        </div>

      </div>

      <hr />

      <p className='py-5 text-sm text-center'>
        © 2026 Your Company - All Rights Reserved
      </p>

    </div>
  )
}

export default Footer