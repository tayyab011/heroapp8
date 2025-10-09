import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatNumber } from '../utilities/numFormat';
import download from "../assets/icon-downloads.png"
import rate from "../assets/icon-ratings.png"
const ProductCard = ({product}) => {
    const navigate =useNavigate()

    const { title, image, downloads , ratingAvg,id} = product;
    return (
      <div
        className="flex flex-col  mb-5"
        onClick={() => navigate(`/products/${id}`)}
      >
        <div className="flex-1 shadow-sm">
          <figure className="rounded-md w-full mx-auto">
            <img
              src={image}
              className="rounded-md md:w-[80%]  w-[60%] mx-auto"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{title}</h2>

            <div className="card-actions justify-between">
              <span className="badge badge-outline bg-[#F1F5E8] border-0">
                <img className="w-4 " src={download} alt="" />
                {formatNumber(downloads)}
              </span>
              <span className="badge badge-outline bg-[#FFF0E1] border-0">
                <img className="w-4 " src={rate} alt="" />
                {ratingAvg}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
};

export default ProductCard;