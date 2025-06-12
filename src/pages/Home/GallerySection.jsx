import React from 'react';

const GallerySection = () => {
  const images = [
    'https://bracusa.org/wp-content/uploads/2024/08/1-2.png',
    'https://cloudfront.timesnownews.com/media/Beach_cleanup.jpg',
    'https://cnr.ncsu.edu/news/wp-content/uploads/sites/10/2023/06/06132023-tree-planting-1-istock-featured.png',
    'https://www.gnms.co.in/wp-content/uploads/2015/09/image_64834412.jpg',
    'https://www.theforage.com/blog/wp-content/uploads/2023/02/Best-coding-bootcamps-online.jpg',
    'https://www.bec.org/wp-content/uploads/2021/03/POK250221-1.jpg',
  ];

  return (
    <div>
      {/* ✅ Gallery Section */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-6">Event Moment Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`event-${i + 1}`}
              className="rounded-xl object-cover w-full h-60"
              loading="lazy"
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default GallerySection;
