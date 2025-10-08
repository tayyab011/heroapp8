import React from 'react';
import apperr from "../assets/App-Error.png"
import { Link } from 'react-router-dom';
const AppsNotFound = () => {
    return (
      <div>
        <div className="bg-[#F5F5F5] py-5">
          <div className="space-y-5">
            <img className="mx-auto py-8" src={apperr} />
            <h1 className="text-center font-bold text-3xl">
              OPPS!! APP NOT FOUND
            </h1>
            <p className="text-center font-[400]">
              The App you are requesting is not found on our system. please try
              another apps
            </p>
            <button className="block mx-auto btn bg-gradient-to-br border-0 rounded-md  text-white font-semibold from-[#6933E5] to-[#9F61F2]">
              <Link to="/products"> Go Back</Link>
            </button>
          </div>
        </div>
      </div>
    );
};

export default AppsNotFound;