import React from 'react'

const NewsLetterBox = () => {
    const onsubmitHandler = (event)=>{
     event.preventDefault();
     
    }
  return (
    <div className=' text-center '>
       <p className=' text-2xl font-medium text-gray-800'>Subscribe now & get 20% off</p>
       <p className=' texxt-gray-400 mt-3'> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Optio libero sint ab, repellendus possimus beatae voluptatum odio ex. Ad cum porro adipisci molestias tempore a enim in fugiat culpa possimus!</p>
       <form onSubmit={onsubmitHandler}className=' w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
        <input className =" w-full sm:flex-1 outline-none "type="email" placeholder=' enter your email' required/>
        <button type='submit' className=' bg-black text-white text-xs px-10 py-4 cursor-pointer'>SUBSCRIBE</button>
       </form>
    </div>
  )
}

export default NewsLetterBox
