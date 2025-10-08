import React from 'react';
import googleplay from "../assets/gogleplay.png"
import applogo from "../assets/apps logo.png"
import heroimg from "../assets/hero.png"
const Banner = () => {
    return (
      <div>
        <div className="hero bg-[#F5F5F5] pt-10">
          <div className=" text-center">
            <div className="max-w-xl">
              <h1 className="md:text-5xl text-3xl font-bold mb-2">We Build</h1>
              <h1 className="md:text-5xl text-3xl font-bold">
                {" "}
                <span className="text-[#9F62F2] font-black">
                  Productive
                </span>{" "}
                Apps
              </h1>
              <p className="py-6 text-[#627382]">
                At HERO.IO , we craft innovative apps designed to make everyday
                life simpler, smarter, and more exciting.Our goal is to turn
                your ideas into digital experiences that truly make an impact.
              </p>
              <div className="flex gap-4 items-center justify-center my-6">
                <button className="btn bg-white text-black border-[#e5e5e5]">
                  <img className="w-6 h-6" src={googleplay} />
                  Login with Google
                </button>
                <button className="btn bg-white text-black border-[#e5e5e5]">
                  <img className="w-6 h-6" src={applogo} alt="" />
                  Login with Google
                </button>
              </div>

              <div className="pt-6">
                <img className="px-5 md:px-0" src={heroimg} alt="" />
              </div>

              
            </div>
          </div>
        </div>
      </div>
    );
};

export default Banner;

