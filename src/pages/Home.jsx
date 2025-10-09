/* import { useState } from "react"; */
import Banner from "../components/Banner";
import StatisticNumber from "../components/StatisticNumber";
/* import { useLoaderData } from "react-router-dom"; */
import ProductCard from "./ProductCard";
import { useProduct } from "../hook/useProduct";
import { Link } from "react-router-dom";


const Home = () => {
     const { products, loading, error } = useProduct();
  /*  console.log(products); */

/*    const product =useLoaderData() */
    const productSlice = products.slice(0, 8);

    return (
      <div>
        <Banner />
        <StatisticNumber />
        <div className="py-5">
          <h1 className=" md:text-4xl text-2xl font-bold  mb-2 text-center">
            Trending Apps
          </h1>
          <p className=" text-center mb-12 px-3">
            Explore All Trending Apps on the Market developed by us
          </p>

          <div className=" grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {productSlice.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="flex py-7">
            <Link
              className="btn mx-auto  bg-gradient-to-br border-0 rounded-md  text-white font-semibold from-[#6933E5] to-[#9F61F2]"
              to="/products"
            >
              Show All
            </Link>
          </div>
        </div>
      </div>
    );
};

export default Home;