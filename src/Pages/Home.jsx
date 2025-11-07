import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { ClipLoader } from 'react-spinners';

const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/latestProduct')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="bg-gray-50 min-h-screen pb-16">
      {/* Header */}
      <div className="text-center pt-12 pb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Latest <span className="text-purple-600">Products</span>
        </h1>
        <p className="text-gray-500 text-sm md:text-base mt-2">
          Explore the newest deals from trusted sellers
        </p>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <ClipLoader color="#7C3AED" size={50} />
        </div>
      ) : data.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-11/12 mx-auto gap-6 mt-6">
          {data.map((deal) => (
            <ProductCard key={deal._id} deal={deal} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Home;
