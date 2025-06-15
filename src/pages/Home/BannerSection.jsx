
// import React from 'react';
// import { motion } from "motion/react"
// import event1 from '../../assets/event1.png'
// import event2 from '../../assets/event2.jpg'
// import { Link } from 'react-router';

// const BannerSection = () => {
//   return (
//     <div className="hero bg-gray-700 min-h-screen mb-10">
//   <div className="hero-content flex-col lg:flex-row-reverse">
//     <div className='flex-1'>
//       <motion.img
//       src={event1}
//       animate={{y: [-0, 50, -0]}}
//       transition= {{duration: 10, repeat: Infinity}}
//       className="max-w-sm border-blue-500 border-s-8 border-b-8 rounded-t-[40px] rounded-br-[40px] shadow-2xl"
//     />
//       <motion.img
//       src={event2}
//       animate={{x: [120, 170, 120]}}
//       transition= {{duration: 10, repeat: Infinity}}
//       className="max-w-sm border-blue-500 border-s-8 border-b-8 rounded-t-[40px] rounded-br-[40px] shadow-2xl"
//     />
//     </div>
//     <div className='flex-1'>
//       <motion.h1
//       initial={{scale: 0}}
//       animate={{
//         scale: 1, transition: {duration: 10, repeat: Infinity},
//         color: ['#c70039', '#4eed05', '#e406fd']
//       }}
//       className="text-4xl font-bold">Discover, Join & Celebrate Events</motion.h1>

//       <motion.p 
//       whileHover={{
//     scale: 1.1,
//     transition: { duration: 0.2 }
//   }}
//       className="py-6 text-4xl font-bold">
//         Connect with local communities and impactful experiences
//       </motion.p>
//       <Link to="upcomingEvents"><button className="btn btn-primary">Get Started</button></Link>
//     </div>
//   </div>
// </div>
//   );
// };

// export default BannerSection;



import React from 'react';
import { motion } from "framer-motion";
import event1 from '../../assets/event1.png';
import event2 from '../../assets/event2.jpg';
import { Link } from 'react-router';

const BannerSection = () => {
  return (
    <div className="hero bg-gray-700 min-h-screen mb-10 px-4 overflow-hidden">
      <div className="hero-content flex flex-col-reverse lg:flex-row-reverse items-center gap-8 max-w-7xl mx-auto">

        {/* Animated Images */}
        <div className='flex-1 flex flex-col items-center gap-4 relative w-full'>
          <motion.img
            src={event1}
            animate={{ y: [0, 30, 0] }} // Smaller movement
            transition={{ duration: 6, repeat: Infinity }}
            className="w-full max-w-xs sm:max-w-sm border-blue-500 border-s-8 border-b-8 rounded-t-[40px] rounded-br-[40px] shadow-2xl object-cover mx-auto"
          />
          <motion.img
            src={event2}
            animate={{ x: [0, 20, 0] }} // Smaller side-to-side animation
            transition={{ duration: 6, repeat: Infinity }}
            className="w-full max-w-xs sm:max-w-sm border-blue-500 border-s-8 border-b-8 rounded-t-[40px] rounded-br-[40px] shadow-2xl object-cover mx-auto"
          />
        </div>

        {/* Text */}
        <div className='flex-1 text-center lg:text-left'>
          <motion.h1
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              transition: { duration: 10, repeat: Infinity },
              color: ['#c70039', '#4eed05', '#e406fd'],
            }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Discover, Join & Celebrate Events
          </motion.h1>

          <motion.p
            whileHover={{ scale: 1.05 }}
            className="text-lg md:text-2xl font-medium mb-6"
          >
            Connect with local communities and impactful experiences
          </motion.p>

          <Link to="/upcomingEvents">
            <button className="btn btn-primary">Get Started</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BannerSection;
