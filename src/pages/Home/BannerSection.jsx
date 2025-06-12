import React from 'react';

const BannerSection = () => {
    return (
        <div>
            {/* ✅ Banner Section */}
      <section className="relative h-[60vh] bg-cover bg-center flex items-center justify-center text-white" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1584697964154-3c25f8f9051f)' }}>
        <div className="bg-black bg-opacity-60 p-10 rounded-xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Discover, Join & Celebrate Events</h1>
          <p className="text-lg md:text-xl">Connect with local communities and experiences</p>
        </div>
      </section>
        </div>
    );
};

export default BannerSection;