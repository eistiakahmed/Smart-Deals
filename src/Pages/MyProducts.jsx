import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { Link } from 'react-router';
// import ProductCard from './ProductCard';

const MyProducts = () => {
  const { user } = useContext(AuthContext);
  const [deals, setDeals] = useState([]);

  // Fetch user's products
  useEffect(() => {
    if (!user?.email) return;

    fetch(`http://localhost:3000/myProduct?email=${user.email}`)
      .then((res) => res.json())
      .then((data) => setDeals(data))
      .catch((err) => console.error(err));
  }, [user]);

  const handleDelete = () => {
    fetch(`http://localhost:3000/deals/${deals._id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => {
      console.log(err)
    })
  };

  // Reusable Tailwind classes
  const thClasses =
    'px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider';
  const tdBaseClasses = 'px-6 py-4 whitespace-nowrap text-sm';
  const actionButtonBase =
    'px-3 py-1 border rounded-lg text-xs font-semibold mx-1 transition duration-150 ease-in-out';

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-11/12 mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          My Products : {deals.length}
        </h1>

        {/* Table Container */}
        <div className="shadow-md rounded-xl overflow-hidden bg-white border border-gray-100">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              {/* Table Header */}
              <thead className="border-b-2 border-dotted border-gray-200 bg-gray-50">
                <tr>
                  <th className={thClasses}>SL No</th>
                  <th className={thClasses}>Image</th>
                  <th className={thClasses}>Product Name</th>
                  <th className={thClasses}>Category</th>
                  <th className={thClasses}>Price</th>
                  <th className={thClasses}>Status</th>
                  <th
                    className={`px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider `}
                  >
                    Actions
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="bg-white divide-y divide-gray-100">
                {deals.length > 0 ? (
                  deals.map((product, index) => (
                    <tr
                      key={product._id}
                      className="hover:bg-gray-50 transition duration-100"
                    >
                      {/* SL No */}
                      <td
                        className={`${tdBaseClasses} font-medium text-gray-900`}
                      >
                        {index + 1}
                      </td>

                      {/* Image */}
                      <td className={tdBaseClasses}>
                        <img
                          src={
                            product.image || 'https://via.placeholder.com/50'
                          }
                          alt={product.title}
                          className="h-10 w-10 object-cover rounded-full border"
                        />
                      </td>

                      {/* Product Name */}
                      <td
                        className={`${tdBaseClasses} text-gray-900 font-medium`}
                      >
                        {product.title}
                      </td>

                      {/* Category */}
                      <td className={`${tdBaseClasses} text-gray-500`}>
                        {product.category || 'N/A'}
                      </td>

                      {/* Price */}
                      <td
                        className={`${tdBaseClasses} text-gray-900 font-semibold`}
                      >
                        ${product.price_min || '—'}
                      </td>

                      {/* Status */}
                      <td className={`${tdBaseClasses}`}>
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full shadow-sm">
                          {product.status || 'Available'}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className={`${tdBaseClasses} font-medium`}>
                        <div className="flex justify-center">
                          <Link to={`/UpdateProduct/${deals._id}`}>
                            <button
                              
                              className={`${actionButtonBase} text-indigo-600 hover:text-indigo-800 border-indigo-300 hover:border-indigo-400`}
                            >
                              Edit
                            </button>
                          </Link>
                          <button
                            onClick={handleDelete}
                            className={`${actionButtonBase} text-pink-600 hover:text-pink-800 border-pink-300 hover:border-pink-400`}
                          >
                            Delete
                          </button>
                          <button
                            className={`${actionButtonBase} text-green-600 hover:text-green-800 border-green-300 hover:border-green-400`}
                          >
                            Make Sold
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center py-8 text-gray-500 italic"
                    >
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Optional Grid Layout (Uncomment if needed) */}
        {/* <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 w-10/12 mx-auto py-10 gap-5 bg-gray-100">
          {deals.map((deal) => (
            <ProductCard key={deal._id} deal={deal} />
          ))}
        </div> */}
      </div>
    </div>
  );
};

export default MyProducts;
