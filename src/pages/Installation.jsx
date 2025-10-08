
import React, { useEffect, useState } from 'react';
import iconrating from "../assets/icon-ratings.png"
import icondownloads from "../assets/icon-downloads.png"
import iconreview from "../assets/icon-review.png"
import Rechart from '../components/Rechart';
const Installation = () => {
    const [local,setLocal]=useState([])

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
}
    return (
      <div className="bg-[#F5F5F5]">
        <div className="space-y-8 pt-5">
          <h1 className="text-center font-bold text-4xl">
            Your Installed Apps
          </h1>
          <p className="text-center">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        <div className="w-11/12 mx-auto space-y-6">
          {local.map((e) => (
            <div className="flex justify-between items-center bg-white p-4 rounded-xl">
              <div className="flex items-center gap-5">
                <img className="w-8 h-8 rounded-md" src={e.image} alt="" />
                <div>
                  {" "}
                  <h1 className="font-bold text-base">{e.title}</h1>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-2">
                      <img className="w-5 " src={icondownloads} alt="" />{" "}
                      <span className="text-[#00D390] font-semibold">
                        {" "}
                        {e.downloads}{" "}
                      </span>
                    </span>
                    <span className="flex items-center gap-2">
                      <img className="w-5 " src={iconrating} alt="" />{" "}
                      <span className=" font-semibold text-[#FF8811]">
                        {" "}
                        {e.ratingAvg}{" "}
                      </span>
                    </span>
                    <span className="flex items-center gap-2 font-semibold">
                      {e.size}M
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <button onClick={()=>removeData(e.id)} className="bg-[#00D390] px-3 py-2 text-white font-semibold rounded-md"> Uninstall</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
};

export default Installation;