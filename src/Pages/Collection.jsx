import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Tittle from '../Components/Tittle'
import ProductItem from '../Components/ProductItem'

function Collection() {

  const { products,showsearch,search } = useContext(ShopContext)

  const [showFilter, setShowFilter] = useState(false)
  const [filterProducts, setFilterProducts] = useState([])
  const [category, setCategory] = useState([])
  const [subcategory, setSubCategory] = useState([])
  const [sortType, setSortType] = useState('relevant')

  // Toggle Category
  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

  // Toggle SubCategory
  const toggleSubCategory = (e) => {
    if (subcategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  // Apply Filters + Sorting
  const applyFilter = () => {
    let productsCopy = [...products]
   if(showsearch && search){
    productsCopy = productsCopy.filter(item=>item.name.toLowerCase().includes(search.toLowerCase()))
   }

    // Category Filter
    if (category.length > 0) {
      productsCopy = productsCopy.filter(item =>
        category.includes(item.category)
      )
    }

    // SubCategory Filter
    if (subcategory.length > 0) {
      productsCopy = productsCopy.filter(item =>
        subcategory.includes(item.subcategory)
      )
    }

    // Sorting
    if (sortType === 'low-high') {
      productsCopy.sort((a, b) => a.price - b.price)
    } else if (sortType === 'high-low') {
      productsCopy.sort((a, b) => b.price - a.price)
    }

    setFilterProducts(productsCopy)
  }

  // Run filter when dependencies change
  useEffect(() => {
    applyFilter()
  }, [category, subcategory, sortType, products,search,showsearch])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>

      {/* Filter Section */}
      <div className='min-w-60'>
        <p
          onClick={() => setShowFilter(!showFilter)}
          className='my-2 text-xl flex items-center cursor-pointer gap-2'
        >
          FILTER
        </p>

        {/* Categories */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? 'block' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>

          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <label className='flex gap-2'>
              <input type="checkbox" value="Men" onChange={toggleCategory} /> Men
            </label>
            <label className='flex gap-2'>
              <input type="checkbox" value="Women" onChange={toggleCategory} /> Women
            </label>
            <label className='flex gap-2'>
              <input type="checkbox" value="Kids" onChange={toggleCategory} /> Kids
            </label>
          </div>
        </div>

        {/* SubCategories */}
        <div className='min-w-60'>
          <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? 'block' : 'hidden'} sm:block`}>
            <p className='mb-3 text-sm font-medium'>SUBCATEGORIES</p>

            <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
              <label className='flex gap-2'>
                <input type="checkbox" value="Topwear" onChange={toggleSubCategory} /> Topwear
              </label>
              <label className='flex gap-2'>
                <input type="checkbox" value="Bottomwear" onChange={toggleSubCategory} /> BottomWear
              </label>
              <label className='flex gap-2'>
                <input type="checkbox" value="Winter Wear" onChange={toggleSubCategory} /> Winter Wear
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <div className="flex-1">

        {/* Title + Sort */}
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Tittle text1={'ALL'} text2={'Collections'} />

          <select
            onChange={(e) => setSortType(e.target.value)}
            className="border-2 border-gray-400 text-sm px-2"
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 gap-y-6">
          {
            filterProducts.map((item, index) => (
              <ProductItem
                key={index}
                name={item.name}
                id={item._id}
                price={item.price}
                image={item.image}
              />
            ))
          }
        </div>

      </div>

    </div>
  )
}

export default Collection