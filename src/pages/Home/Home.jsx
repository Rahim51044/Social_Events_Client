import React from 'react';
import FeatureEvents from './FeatureEvents';
import { Link } from 'react-router';
import FeatureSection from './FeatureSection';

const Home = () => {
    const eventsPromise = fetch('http://localhost:3000/events').then(res=>res.json())
    return (
        <div className='mx-10 max-auto py-5'>
            <FeatureSection></FeatureSection>
            <FeatureEvents eventsPromise={eventsPromise}></FeatureEvents>


            <div className="space-y-20">

      {/* ✅ Banner Section */}
      <section className="relative h-[60vh] bg-cover bg-center flex items-center justify-center text-white" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1584697964154-3c25f8f9051f)' }}>
        <div className="bg-black bg-opacity-60 p-10 rounded-xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Discover, Join & Celebrate Events</h1>
          <p className="text-lg md:text-xl">Connect with local communities and experiences</p>
        </div>
      </section>

      {/* ✅ Feature Section */}
      {/* <section className="max-w-6xl mx-auto px-4 text-center">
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
      </section> */}

      {/* ✅ Gallery Section */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-6">Event Moments</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <img
              key={i}
              src={`https://source.unsplash.com/random/400x300?event,${i}`}
              alt="event"
              className="rounded-xl object-cover w-full h-60"
            />
          ))}
        </div>
      </section>

      {/* ✅ Newsletter Section */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 py-16 px-4 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
        <p className="mb-6">Stay updated with upcoming events and news</p>
        <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="p-3 rounded-lg w-full text-black"
          />
          <button
            type="submit"
            className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg"
          >
            Subscribe
          </button>
        </form>
      </section>
    </div>




        </div>
    );
};

export default Home;