import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext';

const Login = () => {
  const { signInUser, googleLogin } = use(AuthContext);

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    console.log({ email, password });

    signInUser(email, password)
      .then((res) => {
        console.log(res);
      })
      .catch((error) => console.log(error));
  };

  const handleGoogleLogin = () => { 
    googleLogin()
    .then(res => { 
      console.log(res.user)
    })
    .catch(err => { 
      console.log(err)
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-100 via-white to-purple-200">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-xl rounded-2xl p-8">
        {/* Header */}
        <h2 className="text-3xl font-bold text-center text-purple-700 mb-2">
          Welcome Back 👋
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Please login to your account
        </p>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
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

          {/* Forgot password */}
          <div className="text-right">
            <a
              href="#"
              className="text-sm text-purple-600 hover:text-purple-800 transition"
            >
              Forgot password?
            </a>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Sign In
          </button>

          {/* Divider */}
          <div className="flex items-center justify-center my-4">
            <span className="h-px w-1/3 bg-gray-300"></span>
            <span className="mx-2 text-gray-400 text-sm">or</span>
            <span className="h-px w-1/3 bg-gray-300"></span>
          </div>

          {/* Social Login */}
          <button
          onClick={handleGoogleLogin}
            type="button"
            className="w-full py-3 flex items-center justify-center gap-2 border border-gray-300 rounded-xl font-medium text-gray-600 hover:bg-gray-100 transition"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-600 mt-6 text-sm">
          Don’t have an account?{' '}
          <a
            href="#"
            className="text-purple-600 font-medium hover:text-purple-800"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
