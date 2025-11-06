import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext';

const CreateProduct = () => {
  const {user} = use(AuthContext)

  const handleCreate = (e) => {
    e.preventDefault();

    const form = e.target;

    const newProduct = {
      title: form.title.value,
      price_min: parseFloat(form.minPrice.value),
      price_max: form.maxPrice.value
        ? parseFloat(form.maxPrice.value)
        : parseFloat(form.minPrice.value),
      email: form.sellerEmail.value,
      category: form.category.value,
      created_at: new Date().toISOString(),
      image: form.productImageUrl.value,
      status: 'pending',
      location: form.location.value,
      seller_image: form.sellerImageUrl.value,
      seller_name: form.sellerName.value,
      condition: form.condition.value === 'brandNew' ? 'fresh' : 'used',
      usage: form.usageTime.value || 'Brand new',
      description: form.description.value,
      seller_contact: form.sellerContact.value,
    };

    console.log(newProduct);

    fetch('http://localhost:3000/deals', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body:JSON.stringify(newProduct)
    })
    .then(res => res.json())
    .then(data => { 
      console.log(data)
    })
    .catch(err => { 
      console.log(err)
    })

    
  };

  return (
    <>
      <div className="pb-15">
        <h1 className="text-5xl text-center font-bold mb-8 text-gray-800 my-15">
          Create <span className="text-purple-700">A Product</span>
        </h1>
        <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg ">
          <form onSubmit={handleCreate} className="space-y-6">
            {/* Two-Column Layout for Title/Category and Prices */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Title and Min Price */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    placeholder="e.g. Yamaha Fz Guitar for Sale"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Min Price You Want to Sale ($)
                  </label>
                  <input
                    type="number"
                    name="minPrice"
                    placeholder="e.g. 18$"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Category and Max Price */}
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="category"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Category
                  </label>
                  <select
                    name="category"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  >
                    <option value="">Select a Category</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Gadgets">Gadgets</option>
                    <option value="Musical Instruments">
                      Musical Instruments
                    </option>
                    <option value="Fashion">Fashion</option>
                    <option value="Home Appliances">Home Appliances</option>
                    <option value="Sports">Sports</option>
                    <option value="Books">Books</option>
                    {/* Add more options here */}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="maxPrice"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Max Price You Want to Sale ($)
                  </label>
                  <input
                    type="number"
                    name="maxPrice"
                    placeholder="Optional (default = Min Price)"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Product Condition and Usage Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Condition
                </label>
                <div className="flex space-x-6">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="condition"
                      value="brandNew"
                      className="form-radio text-indigo-600"
                      defaultChecked
                    />
                    <span className="ml-2 text-gray-700">Brand New</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="condition"
                      value="used"
                      className="form-radio text-indigo-600"
                    />
                    <span className="ml-2 text-gray-700">Used</span>
                  </label>
                </div>
              </div>

              <div>
                <label
                  htmlFor="usageTime"
                  className="block text-sm font-medium text-gray-700"
                >
                  Product Usage time
                </label>
                <input
                  type="text"
                  name="usageTime"
                  placeholder="e.g. 1 year 3 month"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Image URLs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="productImageUrl"
                  className="block text-sm font-medium text-gray-700"
                >
                  Your Product Image URL
                </label>
                <input
                  type="url"
                  name="productImageUrl"
                  placeholder="https://..."
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div>
                <label
                  htmlFor="sellerImageUrl"
                  className="block text-sm font-medium text-gray-700"
                >
                  Seller Image URL
                </label>
                <input
                  type="url"
                  name="sellerImageUrl"
                  placeholder="https://..."
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Seller Info (Name/Email/Contact) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="sellerName"
                  className="block text-sm font-medium text-gray-700"
                >
                  Seller Name
                </label>
                <input
                  type="text"
                  name="sellerName"
                  placeholder="e.g. Artisan Roasters"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div>
                <label
                  htmlFor="sellerEmail"
                  className="block text-sm font-medium text-gray-700"
                >
                  Seller Email
                </label>
                <input
                  type="email"
                  name="sellerEmail"
                  defaultValue={user.email}
                  placeholder="leli31955@nrrlord.com"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div>
                <label
                  htmlFor="sellerContact"
                  className="block text-sm font-medium text-gray-700"
                >
                  Seller Contact
                </label>
                <input
                  type="tel"
                  name="sellerContact"
                  placeholder="e.g. +1-555-1234"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="block text-sm font-medium text-gray-700"
              >
                Location
              </label>
              <input
                type="text"
                name="location"
                placeholder="City, Country"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700"
              >
                Simple Description about your Product
              </label>
              <textarea
                name="description"
                rows="4"
                placeholder="e.g. I bought this product 3 month ago. did not used more than 1/2 time. actually learning guitar is so tough..."
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Create A Product
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateProduct;
