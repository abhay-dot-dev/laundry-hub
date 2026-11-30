import { useState } from 'react';
import loginImage from '../assets/login-image.png';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/authService.js';

const Login = () => {
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await loginUser(email, password);

      localStorage.setItem('token', response.token);
      setSuccess(response.message + ' Redirecting...');

      setEmail('');
      setPassword('');
      setLoading(false);

      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="h-screen overflow-hidden flex">

      {/* Left Section - Image */}
      <div className="hidden md:block md:w-1/2 h-screen">
        <img
          src={loginImage}
          alt="Laundry Hub"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Section - Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-blue-50 px-4 py-10">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sm:p-10">

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Welcome Back!
            </h1>

            <p className="text-gray-500 mt-2">
              Login to your Laundry Hub account
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-6">

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>

              <input
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>

              <input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Enter your password"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-sm"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <p className="text-center text-sm text-gray-600">
              Don't have an account?
              <Link to="/signup" className="text-blue-600 font-semibold hover:underline ml-1">
                Signup
              </Link>
            </p>

            {success && (
              <p className="text-green-600 text-sm text-center">
                {success}
              </p>
            )}

            {error && (
              <p className="text-red-500 text-sm text-center">
                {error}
              </p>
            )}

          </form>
        </div>
      </div>

    </div>
  );
};

export default Login;