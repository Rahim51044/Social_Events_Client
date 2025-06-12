// import React from 'react';

// const GallerySection = () => {
//   const images = [
//     'https://bracusa.org/wp-content/uploads/2024/08/1-2.png',
//     'https://cloudfront.timesnownews.com/media/Beach_cleanup.jpg',
//     'https://cnr.ncsu.edu/news/wp-content/uploads/sites/10/2023/06/06132023-tree-planting-1-istock-featured.png',
//     'https://www.gnms.co.in/wp-content/uploads/2015/09/image_64834412.jpg',
//     'https://www.theforage.com/blog/wp-content/uploads/2023/02/Best-coding-bootcamps-online.jpg',
//     'https://www.bec.org/wp-content/uploads/2021/03/POK250221-1.jpg',
//   ];

//   return (
//     <div>
//       {/* ✅ Gallery Section */}
//       <section className="max-w-6xl mx-auto px-4">
//         <h2 className="text-3xl font-bold text-center mb-6">Event Moment Gallery</h2>
//         <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//           {images.map((src, i) => (
//             <img
//               key={i}
//               src={src}
//               alt={`event-${i + 1}`}
//               className="rounded-xl object-cover w-full h-60"
//               loading="lazy"
//             />
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default GallerySection;



import React from 'react';

const GallerySection = () => {
  const images = [
    {
      src: 'https://bracusa.org/wp-content/uploads/2024/08/1-2.png',
      caption: 'Community Empowerment Workshop',
    },
    {
      src: 'https://cloudfront.timesnownews.com/media/Beach_cleanup.jpg',
      caption: 'Beach Cleanup 2024',
    },
    {
      src: 'https://cnr.ncsu.edu/news/wp-content/uploads/sites/10/2023/06/06132023-tree-planting-1-istock-featured.png',
      caption: 'Tree Plantation Drive',
    },
    {
      src: 'https://www.gnms.co.in/wp-content/uploads/2015/09/image_64834412.jpg',
      caption: 'Health Awareness Camp',
    },
    {
      src: 'https://www.theforage.com/blog/wp-content/uploads/2023/02/Best-coding-bootcamps-online.jpg',
      caption: 'Coding Bootcamp',
    },
    {
      src: 'https://www.bec.org/wp-content/uploads/2021/03/POK250221-1.jpg',
      caption: 'Charity Donation Program',
    },
  ];

  return (
    <div>
      {/* ✅ Gallery Section with Hover Captions */}
      <section className="border-2 rounded-3xl mx-auto p-4 my-10">
        <h2 className="text-3xl font-bold text-center mb-6">Event Moment Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4">
          {images.map((image, i) => (
            <div key={i} className="relative group overflow-hidden rounded-xl shadow-lg">
              <img
                src={image.src}
                alt={`event-${i + 1}`}
                className="object-cover w-full h-60 transform group-hover:scale-105 transition duration-300"
                loading="lazy"
              />
              {/* Caption Overlay */}
              <div className="absolute inset-0  bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <p className="text-white text-lg font-semibold text-center px-2">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GallerySection;
