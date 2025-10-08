import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatNumber } from '../utilities/numFormat';

const ProductCard = ({product}) => {
    const navigate =useNavigate()

    const { title, image, downloads , ratingAvg,id} = product;
    return (
      <div onClick={() => navigate(`/products/${id}`)}>
        <div className="card  shadow-sm">
          <figure>
            <img src={image} alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{title}</h2>

            <div className="card-actions justify-between">
              <div className="badge badge-outline">
                {formatNumber(downloads)}
              </div>
              <div className="badge badge-outline">{ratingAvg}</div>
            </div>
          </div>
        </div>
      </div>
    );
};

export default ProductCard;