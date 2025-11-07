import React from 'react';
import { Link } from 'react-router';

const ProductCard = ({ deal }) => {
  // console.log(deal);
  return (
    <div className="shadow-md bg-white mx-auto p-5 rounded-2xl">
      <div className="">
        <img
          src={deal.image}
          alt=""
          className="w-[300px] h-[200px] rounded-xl shadow mb-4"
        />
      </div>
      <span className="text-sm rounded-full bg-purple-200 text-purple-600 p-2">
        {deal.category}
      </span>
      <h3 className="mt-2 font-semibold md:h-[50px] lg:h-6">{deal.title}</h3>
      <div className="flex text-purple-600 font-semibold">
        <p>{deal.price_min}</p>-<p>{deal.price_max} 💲</p>
      </div>
      <Link to={`/productDetails/${deal._id}`}>
        <button className="btn btn-outline btn-primary mt-5 w-full">
          View Details
        </button>
      </Link>
    </div>
  );
};

export default ProductCard;
