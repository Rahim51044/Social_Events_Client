// import React, { useEffect, useState } from 'react';
// import EventsCard from '../../shared/EventsCard';

// const FeatureEvents = ({ eventsPromise }) => {
//     const [events, setEvents] = useState([]);
//         const [loading, setLoading] = useState(true);


//     useEffect(() => {
//         eventsPromise
//             .then(data => {
//                 setEvents(data);
//                 setLoading(false);
//             })
//             .catch(error => {
//                 console.error("Failed to load events:", error);
//                 setLoading(false);
//             });
//     }, [eventsPromise]);

//      if (loading) {
//         return <p className='text-center text-xl'>Loading...</p>;
//     }

//     return (
//         <div>
//             <h1 className="text-4xl font-bold text-center py-5 text-green-500">All Social Event</h1>
//             <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2  mx-auto'>
//                 {events.map(event=><EventsCard key={event._id} event={event}></EventsCard>)}
//             </div>
//         </div>
//     );
// };

// export default FeatureEvents;



import React, { useEffect, useState } from 'react';
import EventsCard from '../../shared/EventsCard';

const FeatureEvents = ({ eventsPromise }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(6);
  const defaultVisible = 6;

  useEffect(() => {
    eventsPromise
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Failed to load events:", error);
        setLoading(false);
      });
  }, [eventsPromise]);

  if (loading) {
    return <p className='text-center text-xl'>Loading...</p>;
  }

  const handleViewMore = () => {
    setVisibleCount(events.length); 
  };

  const handleViewLess = () => {
    setVisibleCount(defaultVisible);
  };

  return (
    <div className="pb-10">
      <h1 className="text-4xl font-bold text-center py-5 text-green-500">All Social Event</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-auto'>
        {events.slice(0, visibleCount).map(event => (
          <EventsCard key={event._id} event={event} />
        ))}
      </div>

      {/* View More / Less Buttons */}
      {events.length > defaultVisible && (
        <div className="text-center mt-6">
          {visibleCount < events.length ? (
            <button onClick={handleViewMore} className="btn btn-secondary">
              View More
            </button>
          ) : (
            <button onClick={handleViewLess} className="btn btn-accent">
              View Less
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default FeatureEvents;
