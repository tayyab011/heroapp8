import React from 'react';
import googleplay from "../assets/gogleplay.png"
import applogo from "../assets/apps logo.png"
import heroimg from "../assets/hero.png"
import { Link } from 'react-router-dom';
const Banner = () => {
    return (
      <div>
        <div className="hero bg-[#F5F5F5] pt-10">
          <div className=" text-center">
            <div className="max-w-xl">
              <h1 className="md:text-5xl text-3xl font-bold mb-2">We Build</h1>
              <h1 className="md:text-5xl text-3xl font-bold">
                {" "}
              
                <span className="bg-gradient-to-br from-[#8854EB] to-[#9A65F0] font-black bg-clip-text text-transparent ">
                  Productive
                </span>{" "}
                Apps
              </h1>
              <p className="py-6 text-[#627382] font-medium">
                At HERO.IO , we craft innovative apps designed to make everyday
                life simpler, smarter, and more exciting.Our goal is to turn
                your ideas into digital experiences that truly make an impact.
              </p>
              <div className="flex gap-4 items-center justify-center my-6">
                <button className="btn bg-white text-black border-[#e5e5e5]">
                  <img className="w-6 h-6" src={googleplay} />
                  <Link to="https://play.google.com/store/games?device=windows&pli=1">
                    {" "}
                    Google Play
                  </Link>
                </button>
                <button className="btn bg-white text-black border-[#e5e5e5]">
                  <img className="w-6 h-6" src={applogo} alt="" />
                  <Link to="https://www.apple.com/app-store/"> App Store</Link>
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

