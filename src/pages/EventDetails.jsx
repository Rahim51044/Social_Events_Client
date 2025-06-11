import React from 'react';
import { Link, useLoaderData } from 'react-router';

const EventDetails = () => {
    const { _id, thumbnail, title, description, location, date, email, type } = useLoaderData();

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 p-6">
            <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-gray-800 transition-all hover:shadow-xl">
                <img
                    className="w-full h-64 object-cover"
                    src={thumbnail}
                    alt={title}
                />
                <div className="p-6">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">
                        {title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {description}
                    </p>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        📍 <span className="font-medium">{location}</span>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        🗓️ <span className="font-medium">{date}</span>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        📧 <span className="font-medium">{email}</span>
                    </div>
                    <span className="inline-block px-4 py-1 text-sm font-semibold text-white bg-blue-600 rounded-full">
                        {type}
                    </span>
                </div>
                <div className="p-6 pt-0">
                    <Link to={`/joinEvent/${_id}`}>
                        <button className="btn btn-primary w-full">Join Now</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
