
import React from 'react';
import { motion } from "motion/react"
import event1 from '../../assets/event1.png'
import event2 from '../../assets/event2.jpg'
import { Link } from 'react-router';

const BannerSection = () => {
  return (
    <div className="hero bg-gray-700 min-h-screen mb-10">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className='flex-1'>
      <motion.img
      src={event1}
      animate={{y: [-0, 50, -0]}}
      transition= {{duration: 10, repeat: Infinity}}
      className="max-w-sm border-blue-500 border-s-8 border-b-8 rounded-t-[40px] rounded-br-[40px] shadow-2xl"
    />
      <motion.img
      src={event2}
      animate={{x: [120, 170, 120]}}
      transition= {{duration: 10, repeat: Infinity}}
      className="max-w-sm border-blue-500 border-s-8 border-b-8 rounded-t-[40px] rounded-br-[40px] shadow-2xl"
    />
    </div>
    <div className='flex-1'>
      <motion.h1
      initial={{scale: 0}}
      animate={{
        scale: 1, transition: {duration: 10, repeat: Infinity},
        color: ['#c70039', '#4eed05', '#e406fd']
      }}
      className="text-4xl font-bold">Discover, Join & Celebrate Events</motion.h1>

      <motion.p 
      whileHover={{
    scale: 1.1,
    transition: { duration: 0.2 }
  }}
      className="py-6 text-4xl font-bold">
        Connect with local communities and impactful experiences
      </motion.p>
      <Link to="upcomingEvents"><button className="btn btn-primary">Get Started</button></Link>
    </div>
  </div>
</div>
  );
};

export default BannerSection;
