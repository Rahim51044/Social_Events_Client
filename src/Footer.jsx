import React from 'react';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10 mt-10 mb-5 mx-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* 🔵 Logo + Site Name */}
        <div className="flex items-center gap-3">
          <img
            src="https://cdn3.vectorstock.com/i/1000x1000/85/92/social-events-blue-concept-icon-vector-40508592.jpg"
            alt="Logo"
            className="w-12 h-12 rounded-full object-cover"
          />
          <span className="text-2xl font-bold">Social Events</span>
        </div>

        {/* 🔗 Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/upcomingEvents" className="hover:text-white">Upcoming Events</Link></li>
            <li><Link to="/createEvents" className="hover:text-white">Create Event</Link></li>
            <li><Link to="/manageEvents" className="hover:text-white">Manage Events</Link></li>
          </ul>
        </div>

        {/* 📞 Contact / Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>
          <p>Email: info@socialevents.com</p>
          <p>Phone: +880 1234-567890</p>
          <p>Address: Dhaka, Bangladesh</p>
        </div>

      </div>

      {/* 🧾 Footer Bottom */}
      <div className="text-center text-sm mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Social Events. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
