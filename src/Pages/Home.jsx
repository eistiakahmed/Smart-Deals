import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

const Home = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/latestProduct')
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setData(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <div>
      <h1>Home</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 w-10/12 mx-auto py-10 gap-5 bg-gray-100">
        {data.map((deal) => (
          <ProductCard key={deal._id} deal={deal} />
        ))}
      </div>
    </div>
  );
};

export default Home;
