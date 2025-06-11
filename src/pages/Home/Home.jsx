import React from 'react';
import FeatureEvents from './FeatureEvents';

const Home = () => {
    const eventsPromise = fetch('http://localhost:3000/events').then(res=>res.json())
    return (
        <div className='mx-10 max-auto py-5'>
            <FeatureEvents eventsPromise={eventsPromise}></FeatureEvents>
        </div>
    );
};

export default Home;