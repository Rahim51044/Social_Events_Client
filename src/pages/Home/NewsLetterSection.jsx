import React from 'react';

const NewsLetterSection = () => {
    return (
        <div>
             {/* ✅ Newsletter Section */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 py-16 px-4 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
        <p className="mb-6">Stay updated with upcoming events and news</p>
        <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="p-3 rounded-lg w-full bg-white text-black"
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
    );
};

export default NewsLetterSection;