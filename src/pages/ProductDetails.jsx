
import { useParams } from 'react-router-dom';
import { useProduct } from '../hook/useProduct';
import iconrating from "../assets/icon-ratings.png"
import icondownloads from "../assets/icon-downloads.png"
import iconreview from "../assets/icon-review.png"
import Rechart from '../components/Rechart';
import { useEffect, useState } from 'react';
import { formatNumber } from '../utilities/numFormat';
import AppsNotFound from '../components/AppsNotFound';
import { toast } from 'react-toastify';
const ProductDetails = () => {
    const {
      products,
      loading,
      
    } = useProduct();
    const {id}=useParams()
   const product=products.find(product=>product.id=== Number(id))

const [show,setShow]=useState("")
useEffect(() => {
  const getInstalledId = JSON.parse(localStorage.getItem("installed"));
  const exist = getInstalledId?.some((e) => e.id === product?.id);
  if (exist) setShow(true);
}, [product?.id]);

const { title, image, companyName, downloads,description, ratingAvg, reviews, size } =
  product || {};


  const installedBtnClick=()=>{
  
   const getInstalledId = JSON.parse(localStorage.getItem("installed"));

   let localedAdd =[];

if (!getInstalledId) {
   
   
 localedAdd.push(product);
 
}else{
  
 
 localedAdd = [...getInstalledId, product];
}

  localStorage.setItem("installed", JSON.stringify(localedAdd));
   setShow(true);
   
    toast.success("Installed successfull", {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  }

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center ">
        <div className="loading loading-dots loading-xl mx-auto"></div>
      </div>
    );
  }else if(!product){
    return( <AppsNotFound/>
    )
  }
  
  else{
return (
  <div className="bg-base-200 py-5">
    <div className="hero w-11/12 mx-auto">
      <div className="grid md:grid-cols-12 grid-cols-1 gap-4 w-full">
        <div className="md:col-span-3  p-4">
          <img className="md:w-full w-[70%] mx-auto" src={image} alt="" />
        </div>
        <div className="md:col-span-9  p-4">
          <div>
            <h1 className="font-bold text-3xl">{title}</h1>
            <p>
              Developed by
              <span className="text-[#6A34E5] font-medium">
                {" "}
                {companyName}{" "}
              </span>
            </p>
          </div>
          <hr className="my-6 text-[#001931]" />

          <div className="flex items-center gap-8">
            <div className="text-center">
              <img className="mx-auto" src={icondownloads} alt="" />
              <p>Download</p>
              <h2 className="text-3xl font-bold"> {formatNumber(downloads)}</h2>
            </div>
            <div className="text-center">
              <img className="mx-auto" src={iconrating} alt="" />
              <p>Average Ratings</p>
              <h2 className="text-3xl font-bold">{ratingAvg}</h2>
            </div>
            <div className="text-center">
              <img className="mx-auto" src={iconreview} alt="" />
              <p>Total Reviews</p>
              <h2 className="text-3xl font-bold">{reviews}K</h2>
            </div>
          </div>
          <button
            disabled={show}
            onClick={installedBtnClick}
            className="my-6 bg-[#00D390] px-5 py-2 text-white font-semibold rounded-md"
          >
            {show ? "Installed" : ` Installed Now (${size} Mb)`}
          </button>
        </div>
      </div>

      <hr />
    </div>
    <hr className="my-7 w-11/12 mx-auto" />
    <div className="my-5 w-11/12 mx-auto">
      <h1 className="font-bold text-3xl">Ratings</h1>
      <Rechart data={[...product.ratings].reverse()} />
    </div>

    <div className="w-11/12 mx-auto">
      <h1 className="font-bold text-3xl">Description</h1>
      <p className="mt-5">{description}</p>
    </div>
  </div>
);
  }
    
};

export default ProductDetails;