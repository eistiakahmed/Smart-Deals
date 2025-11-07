import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import { ClockLoader } from 'react-spinners';
import { CgProfile } from 'react-icons/cg';
import { Settings } from 'lucide-react';

const Navbar = () => {
  const { user, logOut, loading } = useContext(AuthContext);

  const handleSignOut = () => {
    logOut()
      .then(() => console.log('Logged out'))
      .catch((error) => console.error(error));
  };

  const links = (
    <>
      {[
        { to: '/', label: 'Home' },
        { to: '/allProducts', label: 'All Products' },
        { to: '/myProducts', label: 'My Products' },
        { to: '/myBids', label: 'My Bids' },
        { to: '/createProduct', label: 'Create Product' },
      ].map((link) => (
        <li key={link.to}>
          <NavLink
            to={link.to}
            className={({ isActive }) =>
              `px-4 py-2 rounded-full transition-all duration-200 font-medium ${
                isActive
                  ? 'bg-purple-100 text-purple-700 border border-purple-500 shadow-md'
                  : 'text-gray-700 hover:text-purple-600 hover:bg-purple-50'
              }`
            }
          >
            {link.label}
          </NavLink>
        </li>
      ))}
    </>
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="navbar w-11/12 mx-auto">
        {/* Navbar Start */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[999] p-3 shadow-xl bg-white rounded-xl w-52"
            >
              {links}
            </ul>
          </div>
          <Link to="/" className="text-3xl font-bold tracking-tight">
            Smart
            <span className="bg-gradient-to-r from-purple-600 to-indigo-400 bg-clip-text text-transparent">
              Deals
            </span>
          </Link>
        </div>

        {/* Navbar Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 flex gap-2">{links}</ul>
        </div>

        {/* Navbar End */}
        <div className="navbar-end">
          {loading ? (
            <ClockLoader size={25} color="#7C3AED" />
          ) : user ? (
            <div className="relative group">
              <img
                src={
                  user?.photoURL ||
                  'https://i.ibb.co/VcY3rmXz/default-avatar.png'
                }
                alt="User"
                className="w-10 h-10 rounded-full border-2 border-purple-500 cursor-pointer"
              />
              {/* Dropdown */}
              <div className="absolute right-0 mt-3 bg-white rounded-lg shadow-lg p-4 w-56 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 origin-top-right z-50">
                <div className="mb-2">
                  <p className="font-semibold text-gray-900">
                    {user?.displayName || 'User'}
                  </p>
                  <p className="text-sm text-gray-600">{user?.email}</p>
                </div>
                <hr className="my-2" />
                <button className="flex items-center gap-2 text-gray-700 hover:text-purple-600 font-medium w-full py-1.5">
                  <CgProfile /> Profile
                </button>
                <button className="flex items-center gap-2 text-gray-700 hover:text-purple-600 font-medium w-full py-1.5">
                  <Settings size={16} /> Settings
                </button>
                <button
                  onClick={handleSignOut}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-1.5 rounded-md mt-3 font-semibold"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <>
              <Link to="/login">
                <button className="btn border border-purple-500 text-purple-600 hover:bg-purple-50 mr-2 transition-all duration-200">
                  Login
                </button>
              </Link>
              <Link to="/register">
                <button className="btn bg-gradient-to-r from-purple-600 to-indigo-400 text-white border-none hover:opacity-90 transition-all duration-200">
                  Register
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
