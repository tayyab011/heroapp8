
import React, { useEffect, useState } from 'react';
import iconrating from "../assets/icon-ratings.png"
import icondownloads from "../assets/icon-downloads.png"
import iconreview from "../assets/icon-review.png"
import Rechart from '../components/Rechart';
import { formatNumber } from '../utilities/numFormat';
import { useProduct } from '../hook/useProduct';
import { toast } from 'react-toastify';
const Installation = () => {
  const {loading}=useProduct()
    const [local,setLocal]=useState([])
    const [sort,setSort]=useState("")

    useEffect(()=>{

     const getInstalleddata = JSON.parse(localStorage.getItem("installed"))

     setLocal(getInstalleddata);
    
    },[])
const removeData=(id)=>{
 const remaininData = local.filter((e) => e.id !== id);

 setLocal(remaininData);

  const existingData = JSON.parse(localStorage.getItem("installed"));
  const filLocalData = existingData.filter((e) => e.id !== id);
  localStorage.setItem("installed", JSON.stringify(filLocalData));
  toast.success("App UnInstalled Successfull", {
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

const sortHandler=(data)=>{
   
if (data === "lowertoupper") {
   setSort("Low - High");
      const ltu = [...local].sort((a, b) => a.downloads - b.downloads);
      setLocal(ltu);

}

if (data === "uppertolower") {
     setSort("High - Low");
  const ltu = [...local].sort((a, b) => b.downloads - a.downloads);
  setLocal(ltu);
}
}

 if (loading) {
   return (
     <div className="min-h-screen flex justify-center items-center ">
       <div className="loading loading-dots loading-xl mx-auto"></div>
     </div>
   );
 }else{
return (
  <div className="bg-[#F5F5F5]">
    <div className="space-y-8 pt-5">
      <h1 className="text-center font-bold text-4xl">Your Installed Apps</h1>
      <p className="text-center">
        Explore All Trending Apps on the Market developed by us
      </p>
    </div>
    <div className="flex justify-between w-11/12 mx-auto mt-6 mb-4">
      <h1 className="font-bold text-2xl">{`(${local? local?.length : 0}) Apps Found`}</h1>
      <div className="dropdown dropdown-left">
        <div
          onClick={sortHandler}
          tabIndex={0}
          role="button"
          className="btn m-1"
        >
          Sort : {sort ? sort : null}
        </div>
        <ul
          tabIndex={0}
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li onClick={() => sortHandler("lowertoupper")}>
            <a>Low-High</a>
          </li>
          <li onClick={() => sortHandler("uppertolower")}>
            <a>High-low</a>
          </li>
        </ul>
      </div>
    </div>
    {local?.length === 0 && (
      <h3 className="text-center font-bold text-4xl py-5">no data found</h3>
    )}
    <div className="w-11/12 mx-auto space-y-6 py-12">
      {local?.map((e) => (
        <div className="flex justify-between items-center bg-white p-4 rounded-xl">
          <div className="flex items-center gap-5">
            <img className="w-8 h-8 rounded-md" src={e.image} alt="" />
            <div>
              {" "}
              <h1 className="font-bold text-base">{e.title}</h1>
              <div className="flex items-center md:gap-4 gap-2">
                <span className="flex items-center gap-2">
                  <img className="md:w-5 w-3" src={icondownloads} alt="" />{" "}
                  <span className="text-[#00D390] font-semibold text-sm md:text-base">
                    {" "}
                    {formatNumber(e?.downloads)}{" "}
                  </span>
                </span>
                <span className="flex items-center gap-2">
                  <img className="md:w-5 w-3 " src={iconrating} alt="" />{" "}
                  <span className=" font-semibold text-[#FF8811] text-sm md:text-base">
                    {" "}
                    {e.ratingAvg}{" "}
                  </span>
                </span>
                <span className="flex items-center gap-2 text-sm md:text-base font-semibold">
                  {e.size}M
                </span>
              </div>
            </div>
          </div>
          <div>
            <button
              onClick={() => removeData(e.id)}
              className="bg-[#00D390] text-white font-semibold rounded-md px-1 py-1 md:px-4 md:py-2"
            >
              {" "}
              Uninstall
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
 }
    
};

export default Installation;