import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const MyProducts = () => {
  const { user } = useContext(AuthContext);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch user's products
  useEffect(() => {
    if (!user?.email) return;

    setLoading(true);
    fetch(`http://localhost:3000/myProduct?email=${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        setDeals(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, [user]);

  // ✅ Handle product delete
  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You won’t be able to revert this!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/deals/${id}`, {
          method: 'DELETE',
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire(
                'Deleted!',
                'Your product has been deleted.',
                'success'
              );
              setDeals((prev) => prev.filter((deal) => deal._id !== id));
            }
          })
          .catch((err) => console.error(err));
      }
    });
  };

  // Tailwind class presets
  const thClasses =
    'px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider';
  const tdBaseClasses = 'px-6 py-4 whitespace-nowrap text-sm';
  const actionButtonBase =
    'px-3 py-1 border rounded-lg text-xs font-semibold mx-1 transition duration-150 ease-in-out';

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-gray-600 text-lg font-medium">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          My Products ({deals.length})
        </h1>

        {/* Table container */}
        <div className="shadow-lg rounded-xl overflow-hidden bg-white border border-gray-100">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              {/* Table Header */}
              <thead className="bg-gray-100 border-b-2 border-dotted border-gray-200">
                <tr>
                  <th className={thClasses}>SL No</th>
                  <th className={thClasses}>Image</th>
                  <th className={thClasses}>Product Name</th>
                  <th className={thClasses}>Category</th>
                  <th className={thClasses}>Price</th>
                  <th className={thClasses}>Status</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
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
                      <td
                        className={`${tdBaseClasses} font-medium text-gray-900`}
                      >
                        {index + 1}
                      </td>
                      <td className={tdBaseClasses}>
                        <img
                          src={
                            product.image || 'https://via.placeholder.com/60'
                          }
                          alt={product.title}
                          className="h-12 w-12 object-cover rounded-lg border"
                        />
                      </td>
                      <td
                        className={`${tdBaseClasses} text-gray-900 font-medium`}
                      >
                        {product.title}
                      </td>
                      <td className={`${tdBaseClasses} text-gray-500`}>
                        {product.category || 'N/A'}
                      </td>
                      <td
                        className={`${tdBaseClasses} text-gray-900 font-semibold`}
                      >
                        ${product.price_min || '—'}
                      </td>
                      <td className={`${tdBaseClasses}`}>
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full shadow-sm">
                          {product.status || 'Available'}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className={`${tdBaseClasses} font-medium`}>
                        <div className="flex justify-center flex-wrap gap-2">
                          <Link to={`/UpdateProduct/${product._id}`}>
                            <button
                              className={`${actionButtonBase} text-indigo-600 hover:text-indigo-800 border-indigo-300 hover:border-indigo-400`}
                            >
                              Edit
                            </button>
                          </Link>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className={`${actionButtonBase} text-pink-600 hover:text-pink-800 border-pink-300 hover:border-pink-400`}
                          >
                            Delete
                          </button>
                          <button
                            className={`${actionButtonBase} text-green-600 hover:text-green-800 border-green-300 hover:border-green-400`}
                          >
                            Mark Sold
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center py-10 text-gray-500 italic"
                    >
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View (Optional) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden mt-6">
          {deals.map((product) => (
            <div
              key={product._id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm p-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={product.image || 'https://via.placeholder.com/80'}
                  alt={product.title}
                  className="h-16 w-16 rounded-lg object-cover"
                />
                <div>
                  <h2 className="font-semibold text-gray-900">
                    {product.title}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {product.category || 'N/A'}
                  </p>
                  <p className="font-semibold text-gray-800 mt-1">
                    ${product.price_min}
                  </p>
                </div>
              </div>

              <div className="flex justify-end mt-3 gap-2">
                <Link to={`/UpdateProduct/${product._id}`}>
                  <button className="text-indigo-600 border border-indigo-300 hover:border-indigo-400 px-3 py-1 rounded-lg text-xs font-semibold">
                    Edit
                  </button>
                </Link>
                <button
                  onClick={() => handleDelete(product._id)}
                  className="text-pink-600 border border-pink-300 hover:border-pink-400 px-3 py-1 rounded-lg text-xs font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyProducts;
