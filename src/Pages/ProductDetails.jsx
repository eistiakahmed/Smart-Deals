// import React, { useContext, useState } from 'react';
import { ChevronLeft, MapPin, Mail, Tag, X } from 'lucide-react';
import { use, useEffect, useRef, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
// import { AuthContext } from '../Context/AuthContext';
import Swal from 'sweetalert2';

const ProductDetails = () => {
  const { user } = use(AuthContext);

  const data = useLoaderData();
  const {
    _id,
    title,
    image,
    category,
    price_min,
    price_max,
    created_at,
    seller_image,
    seller_name,
    email,
    location,
    status,
    condition,
    usage,
    description,
  } = data;

  const [bids, setBids] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/product/bids/${_id}`, {
      headers: {
        authorization: `Bearer ${user.accessToken}`,
      }
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setBids(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [_id, user]);

  // console.log(data)
  // const { user } = useContext(AuthContext);
  // const [showModal, setShowModal] = useState(false);
  // const [bidPrice, setBidPrice] = useState('');

  const bidModalRef = useRef(null);

  const handleBidModalOpen = () => {
    bidModalRef.current.showModal();
  };

  const handleBidSubmit = (e) => {
    e.preventDefault();
    const bidInfo = {
      product: _id,
      buyer_image: e.target.image.value,
      buyer_name: e.target.name.value,
      buyer_contact: e.target.contactInfo.value,
      buyer_email: e.target.buyer_email.value,
      bid_price: e.target.bidPrice.value,
      status: 'pending',
    };
    console.log(bidInfo);

    fetch('http://localhost:3000/bids', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify(bidInfo),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidModalRef.current.close();
          Swal.fire({
            position: 'top-end',
            icon: 'success',
            title: 'Your bid has been placed',
            showConfirmButton: false,
            timer: 1500,
          });

          bidInfo._id = data.insertedId;
          const newBids = [...bids, bidInfo];
          newBids.sort((a, b) => b.bid_price - a.bid_price);
          setBids(newBids);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      <div className="min-h-screen bg-linear-to-b from-gray-50 to-gray-100 px-4 sm:px-8 py-8 font-inter">
        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="mb-8 flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-all duration-200"
        >
          <ChevronLeft size={20} />
          <span className="font-medium text-sm sm:text-base">
            Back to Products
          </span>
        </button>

        {/* Product Card */}
        <div className="bg-white shadow-lg rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-10 p-6 sm:p-10 hover:shadow-xl transition-all duration-300">
          {/* Left Section: Image */}
          <div className="relative flex items-center justify-center">
            <img
              src={image}
              alt={title}
              className="w-full h-[340px] sm:h-[420px] object-cover rounded-2xl border border-gray-200 transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Right Section: Details */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-1">
                {title}
              </h1>
              <p className="text-gray-500 text-sm mb-6">{category}</p>

              <div className="mb-6">
                <p className="text-3xl font-semibold text-green-600">
                  ${price_min} - ${price_max}
                </p>
                <p className="text-gray-500 text-sm">Price range</p>
              </div>

              {/* Product Info */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  🛍️ Product Details
                </h3>
                <div className="space-y-2 text-gray-600 text-sm">
                  <p>
                    <span className="font-medium text-gray-800">
                      Product ID:
                    </span>{' '}
                    {_id}
                  </p>
                  <p>
                    <span className="font-medium text-gray-800">Posted:</span>{' '}
                    {new Date(created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Seller Info */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  👤 Seller Information
                </h3>

                <div className="flex items-center gap-4">
                  <img
                    src={seller_image}
                    alt={seller_name}
                    className="w-14 h-14 rounded-full object-cover border shadow-sm"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-base">
                      {seller_name}
                    </h4>
                    <p className="flex items-center gap-1 text-gray-600 text-sm">
                      <Mail size={14} /> {email}
                    </p>
                    <p className="flex items-center gap-1 text-gray-600 text-sm">
                      <MapPin size={14} /> {location}
                    </p>
                    <div
                      className={`mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      <Tag size={12} /> {status}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={handleBidModalOpen}
              className="mt-8 bg-linear-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 transition-all duration-300 text-white font-semibold py-3 rounded-xl shadow-md w-full hover:shadow-lg"
            >
              I Want to Buy This Product
            </button>
          </div>
        </div>

        {/* Product Description Section */}
        <div className="bg-white mt-10 p-6 sm:p-10 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300">
          <h3 className="text-xl font-semibold text-gray-900 mb-5">
            Product Description
          </h3>

          <div className="flex flex-wrap gap-3 text-sm text-gray-700 mb-6">
            <p className="rounded-full bg-gray-200 px-5 py-2">
              <span className="font-medium text-purple-600">Condition:</span>{' '}
              {condition}
            </p>
            <p className="rounded-full bg-gray-200 px-5 py-2">
              <span className="font-medium text-purple-600">Usage:</span>{' '}
              {usage}
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed text-[15px] sm:text-base text-justify">
            {description}
          </p>
        </div>

        {/* 🧾 Modal Form */}

        <dialog
          ref={bidModalRef}
          className="modal modal-bottom sm:modal-middle"
        >
          <div className="modal-box">
            <h3 className="font-bold text-xl text-center mb-5">
              Give Seller Your Offered Price
            </h3>

            <form onSubmit={handleBidSubmit}>
              <fieldset className="fieldset">
                <div className="flex gap-5">
                  <div>
                    <label className="label pb-2">Buyer Name</label>
                    <input
                      type="email"
                      className="input"
                      readOnly
                      name="name"
                      defaultValue={user.displayName}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="label pb-2">Buyer Email</label>
                    <input
                      type="email"
                      className="input"
                      readOnly
                      name="buyer_email"
                      defaultValue={user.email}
                      placeholder="Your  Email"
                    />
                  </div>
                </div>
                <label className="label">Buyer Image URL</label>
                <input
                  type="text"
                  className="input"
                  name="image"
                  readOnly
                  defaultValue={user.photoURL}
                  placeholder="https://...your_img_url"
                />
                <label className="label">Place your Price</label>
                <input
                  type="text"
                  className="input"
                  name="bidPrice"
                  placeholder="e.g. Artisan Roasters"
                />
                <label className="label">Contact Info</label>
                <input
                  type="text"
                  className="input"
                  name="contactInfo"
                  placeholder="e.g. +1-555-1234"
                />
                <button className="btn btn-active btn-primary  mt-5">
                  Submit Bid
                </button>
              </fieldset>
            </form>
            <div className="modal-action">
              <form method="dialog">
                {/* if there is a button in form, it will close the modal */}
                <button className="btn btn-outline btn-secondary mr-4 rounded-3xl">
                  Cancel
                </button>
              </form>
            </div>
          </div>
        </dialog>
      </div>

      <div className="py-10 w-11/12 mx-auto">
        <h1 className="text-5xl font-bold">
          {' '}
          Bids For This Products:{' '}
          <span className="text-purple-400">{bids.length}</span>
        </h1>
        <div className="overflow-x-auto shadow-md bg-white rounded-2xl mt-5">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL No.</th>
                <th>Buyer Name</th>
                <th>Buyer Email</th>
                <th>Bid Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {bids.map((bid, index) => (
                <tr>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={bid.buyer_image}
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.buyer_name}</div>
                        <div className="text-sm opacity-50">United States</div>
                      </div>
                    </div>
                  </td>
                  <td>{bid.buyer_email}</td>
                  <td>${bid.bid_price}</td>
                  <th>
                    <button className="btn btn-ghost btn-xs"></button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
