import React from 'react';
import { useLoaderData } from 'react-router';
import ProductCard from './ProductCard';

const AllProducts = () => {
  
  const data = useLoaderData()
  // console.log(data)





  return (
    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 w-10/12 mx-auto py-10 gap-5 bg-gray-100'>
      {
        data.map(deal => <ProductCard key={deal._id} deal={deal}/>)
      }
    </div>
  );
};

export default AllProducts;