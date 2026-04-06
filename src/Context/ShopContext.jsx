import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const currency = "$";
  const deliveryFee = 10;
  const[search,setsearch] =useState('')
  const[showsearch,setshowsearch] = useState(false)
 const[cartitems,setcartitems] = useState({});

 const AddtoCartItems = (itemId, size = "default") => {
  setcartitems((prev) => {
    let cartData = structuredClone(prev);

    if (!cartData[itemId]) {
      cartData[itemId] = {};
    }

    if (cartData[itemId][size]) {
      cartData[itemId][size] += 1;
    } else {
      cartData[itemId][size] = 1;
    }

    return cartData;
  });
};

 const GetCartCount = ()=>{
  let count = 0
  for(const items in cartitems){
    for( const item in cartitems[items]){
      try{
        if(cartitems[items][item]){
          count+=cartitems[items][item]
        }

      }catch(error){
          console.log(error)
      }
    }
  }
   return count
 }
useEffect(() => {
  console.log(cartitems);
}, [cartitems]);
  const value = {
    products,
    currency,
    deliveryFee,
    search,
    setsearch,
    showsearch,
    setshowsearch,
     cartitems,
     AddtoCartItems,
     GetCartCount
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;