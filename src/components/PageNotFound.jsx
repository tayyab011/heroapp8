import React from 'react';
import errimg from "../assets/error-404.png"
import { Link } from 'react-router-dom';
const PageNotFound = () => {
    return (
      <div className="bg-[#F5F5F5] py-5">
        <div className="space-y-5">
          <img className="mx-auto py-8" src={errimg} />
          <h1 className="text-center font-bold text-3xl">
            Oops, page not found!
          </h1>
          <p className="text-center font-[400]">
            The page you are looking for is not available.
          </p>
          <button className="block mx-auto btn bg-gradient-to-br border-0 rounded-md  text-white font-semibold from-[#6933E5] to-[#9F61F2]">
            <Link to="/"> Go Back</Link>
          </button>
        </div>
      </div>
    );
};

export default PageNotFound;