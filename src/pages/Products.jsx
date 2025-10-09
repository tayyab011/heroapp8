import React, { useEffect, useState } from 'react';
import { useProduct } from '../hook/useProduct';
import ProductCard from './ProductCard';
import Loader from '../components/Loader';

const Products = () => {
    const {products,loading}=useProduct();
    const [search,setSearch]=useState("");
    const [searchLoading,setSearchLoading]=useState(false);

const onChangeHandler = (e)=>{
  
  setSearchLoading(true)
  setSearch(e.target.value);

  setTimeout(() => { 
   setSearchLoading(false);
 }, 500);
}


 const remainingData = products.filter((product) =>
   product.title.toLowerCase().includes(search.toLowerCase())
 );
if (loading ) {
  return (
    <div className="min-h-screen flex justify-center items-center  ">
      <div className="loading loading-dots loading-xl mx-auto"></div>
    </div>
  );
} else {
  return (
    <div className="w-11/12 mx-auto">
      <h1 className="md:text-4xl text-3xl font-bold mb-2 mt-8 text-center">
        Our All Applications
      </h1>
      <p className=" text-center mt-4">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>

      <div className="flex justify-between items-center my-8">
        <h3 className="font-bold">
          {remainingData.length === 0
            ? "No App Found"
            : `(${remainingData.length}) Apps Found`}
        </h3>

        <label className="input">
          <svg
            className="h-6 opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            value={search}
            onChange={onChangeHandler}
            className="grow"
            placeholder="Search"
          />
        </label>
      </div>
      {remainingData.length === 0 && (
        <h1 className="text-center font-bold text-3xl md:text-5xl py-6">
          Apps not found
        </h1>
      )}

      {searchLoading ? (
        <div className=" flex justify-center items-center  ">
          <div className="loading loading-dots loading-xl mx-auto"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {remainingData.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      
    </div>
  );
}

   
};

export default Products;