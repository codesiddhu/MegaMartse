import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { assets } from '../assets/assets'
import { useLocation } from 'react-router-dom'

const Search = () => {
    const {search,setsearch,showsearch,setshowsearch} =useContext(ShopContext)
    const location =useLocation()
     const[Visible,setVisible]  =useState(false)
    useEffect(()=>{
        
        if(location.pathname.includes('collection') && showsearch){
              setVisible(true);
        }
        else{
            setVisible(false)
        }
    },[location])
  return showsearch  && Visible ? (
    <div className=' border-t border-b bg-gray-50 text-center'>
        <div className=' inline-flex items-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2'>
           <input value={search} onChange={(e)=>setsearch(e.target.value)} type='text' placeholder=' search here 'className=' flex-1 outline-none bg-inherit text-sm '/>
           <img src={assets.search_icon} className=' w-4 ' alt="" />
        </div>
        <img onClick={()=>setshowsearch(false)} src={assets.cross_icon} className='inline w-3 cursor-pointer ' alt="" />
      
    </div>
  ):null
}

export default Search
