import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Context/AuthContext';
import Swal from 'sweetalert2';

const MyBids = () => {
  const { user } = useContext(AuthContext);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);

  // console.log('Token', user.accessToken);

  useEffect(() => {
    setLoading(true);
    if (user?.email) {
      fetch(`http://localhost:3000/bids?email=${user?.email}`,{ 
        headers: { 
          authorization: `Bearer ${user.accessToken}`
        }
      })
        .then((res) => res.json())
        .then((data) => {
          // console.log('Fetched Bids:', data);
          setBids(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Error fetching bids:', err);
          setLoading(false);
        });
    }
  }, [user]);

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${id}`, {
          method: 'DELETE',
        })
          .then((res) => res.json())
          .then((data) => {
            console.log('Deleted:', data);
            if (data.deletedCount > 0) {
              Swal.fire('Deleted!', 'Your bid has been removed.', 'success');
              // Remove the deleted bid from state
              setBids((prev) => prev.filter((bid) => bid._id !== id));
            }
          })
          .catch((err) => {
            console.error('Error deleting bid:', err);
            Swal.fire('Error', 'Failed to delete bid.', 'error');
          });
      }
    });
  };

  const thClasses =
    'px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider';
  const tdBaseClasses = 'px-6 py-4 text-sm';
  const actionButtonBase =
    'px-3 py-1 border rounded-lg text-xs font-semibold mx-1 transition duration-150 ease-in-out';

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <p className="text-xl font-medium text-gray-700">Loading Bids...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-11/12 mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          My Bids: {bids.length}
        </h1>

        <div className="shadow-md rounded-xl overflow-hidden bg-white border border-gray-100">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="border-b-2 border-dotted border-gray-200 bg-gray-50">
                <tr>
                  <th className={thClasses}>SL No</th>
                  <th className={thClasses}>Product</th>
                  <th className={thClasses}>Seller</th>
                  <th className={thClasses}>Bid Price</th>
                  <th className={thClasses}>Status</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-100">
                {bids.length > 0 ? (
                  bids.map((bid, index) => (
                    <tr
                      key={bid._id}
                      className="hover:bg-gray-50 transition duration-100"
                    >
                      <td
                        className={`${tdBaseClasses} font-medium text-gray-900`}
                      >
                        {index + 1}
                      </td>

                      <td className={tdBaseClasses}>
                        <div className="flex items-center">
                          <img
                            src={bid?.buyer_image}
                            className="h-12 w-12 bg-gray-200 rounded-lg mr-4"
                          />
                          <div>
                            <div className="font-medium text-gray-900">
                              {bid.buyer_name || 'Unnamed Product'}
                            </div>
                            <div className="text-gray-500 text-xs">
                              ${bid.bid_price || '—'}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className={tdBaseClasses}>
                        <div className="text-sm font-medium text-gray-900">
                          {bid.buyer_name || 'N/A'}
                        </div>
                        <div className="text-xs text-gray-500">
                          {bid.buyer_email || 'N/A'}
                        </div>
                      </td>

                      <td
                        className={`${tdBaseClasses} text-gray-900 font-semibold`}
                      >
                        ${bid.bid_price}
                      </td>

                      <td className={tdBaseClasses}>
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full shadow-sm">
                          {bid.status || 'Pending'}
                        </span>
                      </td>

                      <td
                        className={`${tdBaseClasses} font-medium text-center`}
                      >
                        <div className="flex justify-center">
                          <button
                            onClick={() => handleDelete(bid._id)}
                            className={`${actionButtonBase} bg-red-500 text-white border-red-500 hover:bg-red-600`}
                          >
                            Remove Bid
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-8 text-gray-500 italic"
                    >
                      No bids found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBids;
