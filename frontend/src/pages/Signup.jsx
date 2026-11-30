import { useState, } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/authService.js';

const Signup = () => {
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        try {
            await registerUser(name, email, password);

            setName('');
            setError('');
            setEmail('');
            setPassword('');

        } catch (err) {
            setError(err.response?.data?.message || err.message);
            setTimeout(() => {
                navigate('/login');
            }, 1000);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                <h1 className="text-3xl font-bold text-gray-800 text-center">
                    Create Account
                </h1>

                <p className="text-gray-500 text-center mt-2 mb-8">
                    Join Laundry Hub and make laundry effortless.
                </p>

                <form onSubmit={handleFormSubmit} className="space-y-5">

                    {/* Name */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                            Name
                        </label>
                        <input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            type="text"
                            placeholder="Enter your name"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                        </label>
                        <input
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    {/* Password */}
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
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition duration-200"
                    >
                        Create Account
                    </button>

                    <p className="text-center text-sm text-gray-600">
                        Already have an account?
                        <Link to="/login" className="text-blue-500 font-semibold hover:underline ml-1">
                            Login
                        </Link>
                    </p>

                    {error && (
                        <p className="text-red-500 text-sm text-center">{error}</p>
                    )}

                </form>

            </div>

        </div>
    );
}

export default Signup