import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { useNavigate, Link } from 'react-router';
import { FcGoogle } from 'react-icons/fc';

const Login = () => {
  const { signInUser, googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    signInUser(email, password)
      .then(() => navigate('/'))
      .catch((error) => console.error(error));
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then(() => navigate('/'))
      .catch((err) => console.error(err));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 via-white to-purple-100">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl p-8 transform hover:scale-[1.01] transition-all duration-300">
        {/* Header */}
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-1">
          Welcome Back 👋
        </h2>
        <p className="text-center text-gray-500 mb-8 text-sm">
          Sign in to continue your journey with{' '}
          <span className="font-semibold text-purple-600">Smart Deals</span>
        </p>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email Address
            </label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-200"
              required
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <a
              href="#"
              className="text-sm text-purple-600 hover:text-purple-800 transition"
            >
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-linear-to-r from-purple-600 to-indigo-500 text-white rounded-xl font-semibold shadow-md hover:opacity-90 transition-all duration-200"
          >
            Sign In
          </button>

          {/* Divider */}
          <div className="flex items-center justify-center my-4">
            <span className="h-px w-1/3 bg-gray-300"></span>
            <span className="mx-2 text-gray-400 text-sm">or</span>
            <span className="h-px w-1/3 bg-gray-300"></span>
          </div>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            type="button"
            className="w-full py-3 flex items-center justify-center gap-2 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-all duration-200"
          >
            <FcGoogle size={22} />
            Continue with Google
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-600 mt-6 text-sm">
          Don’t have an account?{' '}
          <Link
            to="/register"
            className="text-purple-600 font-medium hover:text-purple-800"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
