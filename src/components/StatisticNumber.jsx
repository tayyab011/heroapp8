import React from 'react';

const StatisticNumber = () => {
    return (
      <div>
        <section className="body-font bg-gradient-to-br from-[#6933E5] to-[#9F61F2]">
          <div className="container px-5 pt-12 pb-5 mx-auto">
            <div className="flex flex-col text-center w-full ">
              <h1 className="sm:text-3xl md:text-3xl text-2xl title-font font-bold mb-4 text-white">
                Trusted by Millions, Built for You
              </h1>
            </div>
            <div className="flex justify-center flex-wrap text-center">
              <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
                <div className=" px-4 py-6 rounded-lg space-y-4">
                  <p className="text-white text-sm">Total Downloads</p>
                  <h2 className="  font-black text-5xl text-white">29.6M</h2>
                  <p className="text-white text-sm">21% more than last month</p>
                </div>
              </div>
              <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
                <div className=" px-4 py-6 rounded-lg space-y-4">
                  <p className="text-white text-sm">Total Reviews</p>
                  <h2 className="  font-black text-5xl text-white">906K</h2>
                  <p className="text-white text-sm">46% more than last month</p>
                </div>
              </div>
              <div className="p-4 md:w-1/4 sm:w-1/2 w-full">
                <div className=" px-4 py-6 rounded-lg space-y-4">
                  <p className="text-white text-sm">Active Apps</p>
                  <h2 className="  font-black text-5xl text-white">132+</h2>
                  <p className="text-white text-sm">31 more will Launch</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
};

export default StatisticNumber;