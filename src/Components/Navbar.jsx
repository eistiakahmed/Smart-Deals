import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import { ClockLoader } from 'react-spinners';
import { CgProfile } from 'react-icons/cg';
import { Settings } from 'lucide-react';

const Navbar = () => {
  const { user, logOut, loading } = use(AuthContext);

  const handleSignOut = () => {
    logOut()
      .then((res) => {
        console.log(res);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const links = (
    <>
      <li className="font-medium">
        <NavLink
          to="/"
          className={({ isActive }) =>
            ` rounded-full font-medium ${
              isActive
                ? 'bg-purple-100 text-purple-700 border-2 border-purple-600 shadow-md'
                : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
            }`
          }
        >
          Home
        </NavLink>
      </li>

      <li className="font-medium">
        <NavLink
          to="/allProducts"
          className={({ isActive }) =>
            ` rounded-full font-medium ${
              isActive
                ? 'bg-purple-100 text-purple-700 border-2 border-purple-600 shadow-md'
                : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
            }`
          }
        >
          All Products
        </NavLink>
      </li>

      <li className="font-medium">
        <NavLink
          to="/myProducts"
          className={({ isActive }) =>
            ` rounded-full font-medium ${
              isActive
                ? 'bg-purple-100 text-purple-700 border-2 border-purple-600 shadow-md'
                : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
            }`
          }
        >
          My Products
        </NavLink>
      </li>
      <li className="font-medium">
        <NavLink
          to="/myBids"
          className={({ isActive }) =>
            ` rounded-full font-medium ${
              isActive
                ? 'bg-purple-100 text-purple-700 border-2 border-purple-600 shadow-md'
                : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
            }`
          }
        >
          My Bids
        </NavLink>
      </li>
      <li className="font-medium">
        <NavLink
          to="/createProduct"
          className={({ isActive }) =>
            ` rounded-full font-medium ${
              isActive
                ? 'bg-purple-100 text-purple-700 border-2 border-purple-600 shadow-md'
                : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
            }`
          }
        >
          Create Product
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar w-10/12 mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {' '}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{' '}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <h1 className="text-2xl font-bold">
            Smart
            <span className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-bold">
              Deals
            </span>
          </h1>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          {loading ? (
            <ClockLoader />
          ) : user ? (
            <>
              <div className="relative group">
                <img
                  src={
                    user.photoURL ||
                    'https://i.ibb.co/VcY3rmXz/default-avatar.png'
                  }
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-blue-500 cursor-pointer"
                />

                <div className="absolute right-0 mt-2  bg-white shadow-lg rounded-lg p-3 opacity-0 group-hover:opacity-100 transform scale-95 group-hover:scale-100 transition-all duration-300 z-50">
                  <p className="font-bold text-gray-800 text-xl ">
                    {user.displayName || 'User'}
                  </p>
                  <p className="font-semibold text-gray-800 text-sm">
                    {user.email || 'User'}
                  </p>
                  <hr className="my-2" />
                  <p className="flex items-center gap-1 font-semibold text-gray-800 text-sm">
                    <CgProfile />
                    Profile
                  </p>
                  <p className="flex gap-1 items-center font-semibold text-gray-800 text-sm">
                    {' '}
                    <Settings />
                    Sitting
                  </p>
                  <button
                    onClick={handleSignOut}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-1.5 rounded-md text-sm font-medium transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] mr-4 bg-clip-text text-transparent border border-purple-500 hover:scale-105 transition-transform duration-200">
                  Login
                </button>
              </Link>
              <Link to="/register">
                <button className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white border-purple-500 hover:scale-105 transition-transform duration-200">
                  Register
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
