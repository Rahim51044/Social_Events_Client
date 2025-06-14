import React from 'react';
import FeatureEvents from './FeatureEvents';
import { Link } from 'react-router';
import FeatureSection from './FeatureSection';
import BannerSection from './BannerSection';
import GallerySection from './GallerySection';
import NewsLetterSection from './NewsLetterSection';
import ThemeToggle from '../../ThemeToggle';

const Home = () => {
    const eventsPromise = fetch('https://social-events-server.vercel.app/events').then(res=>res.json())
    return (
        <div className='mx-10 max-auto py-10 '>

        <ThemeToggle></ThemeToggle>
    
            <BannerSection></BannerSection>
            <FeatureSection></FeatureSection>
            <FeatureEvents eventsPromise={eventsPromise}></FeatureEvents>
            <GallerySection></GallerySection>
            <NewsLetterSection></NewsLetterSection>
        </div>
    );
};

export default Home;