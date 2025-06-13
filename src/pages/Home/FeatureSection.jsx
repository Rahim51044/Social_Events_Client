import React from 'react';
import { Link } from 'react-router';

const FeatureSection = () => {
    return (
        <div>
             {/* ✅ Feature Section */}
      <section className="border-2 bg-gray-400 rounded-3xl mx-auto px-4 text-center py-4">
        <h2 className="text-3xl font-bold mb-6">Why Choose Our Platform?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Easy Event Creation</h3>
            <p>Create and manage your events in just a few clicks.</p>
            <Link to={`/createEvents/`}>
            <button className='btn btn-primary w-full'>Create Event</button>
          </Link>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Join Events Easily</h3>
            <p>Explore and join events that interest you, from any device.</p>
            <Link to={`/upcomingEvents/`}>
            <button className='btn btn-primary w-full'>Join Event</button>
          </Link>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Secure & Verified</h3>
            <p>All user data and participation are protected using secure authentication.</p>
            <Link to={`/register/`}>
            <button className='btn btn-primary w-full'>Register</button>
          </Link>
          </div>
        </div>
      </section>
        </div>
    );
};

export default FeatureSection;