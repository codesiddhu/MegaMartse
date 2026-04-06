import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'

function Products() {

  const { productId } = useParams()
  const { products,AddtoCartItems } = useContext(ShopContext)

  const [productData, setProductData] = useState(null)
  const [image, setImage] = useState('')

  // Fetch Product
  const fetchData = () => {
    const foundProduct = products.find(item => item._id === productId)

    if (foundProduct) {
      setProductData(foundProduct)
      setImage(foundProduct.image[0])
    }
  }

  useEffect(() => {
    fetchData()
  }, [productId, products])

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>

      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/* Images Section */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">

          {/* Small Images */}
          <div className='flex sm:flex-col overflow-auto sm:overflow-y-scroll justify-between sm:justify-normal'>
            {
              productData.image.map((item, index) => (
                <img
                  src={item}
                  key={index}
                  onClick={() => setImage(item)}
                  className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer border'
                  alt=""
                />
              ))
            }
          </div>

          {/* Main Image */}
          <div className='w-full sm:w-[80%]'>
            <img src={image} className='w-full h-auto' alt="" />
          </div>

        </div>

        {/* Product Details */}
        <div className='flex-1'>
          <h1 className='text-2xl font-medium mb-2'>{productData.name}</h1>
          <p className='text-xl font-semibold text-gray-700 mb-4'>₹{productData.price}</p>

          <p className='text-gray-500 mb-4'>
            {productData.description || "No description available"}
          </p>

          <button onClick={()=>AddtoCartItems(productData._id)}className='bg-black text-white px-6 py-2'>
            ADD TO CART
          </button>
        </div>

      </div>

    </div>
  ) : (
    <div className='text-center mt-10'>Loading...</div>
  )
}

export default Products