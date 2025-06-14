
import React from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-center px-4 py-5 mx-10 my-5">
            <img
                src="https://img.freepik.com/free-vector/oops-404-error-with-broken-robot-concept-illustration_114360-5529.jpg?semt=ais_hybrid&w=740"
                alt="404 Not Found"
                className="w-full max-w-md mb-8"
            />
            <h1 className="text-5xl font-extrabold text-red-600 mb-4">404</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Oops! Page not found.
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
                The page you're looking for doesn't exist or has been moved.
            </p>
            <Link
                to="/"
                className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition duration-300"
            >
                Back to Home
            </Link>
        </div>
    );
};

export default ErrorPage;
