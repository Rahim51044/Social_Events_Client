// import React from 'react';

// const UpcomingEvents = () => {
//     return (
//         <div>
//             UpcomingEvents
//         </div>
//     );
// };

// export default UpcomingEvents;


import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import useAuth from '../../hooks/useAuth';

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const {_id} = useAuth

  useEffect(() => {
    fetch('http://localhost:3000/events') // Change to your backend URL
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="grid md:grid-cols-3 gap-6 p-4">
      {events.map(event => (
        <div key={event._id} className="card bg-base-100 shadow-xl">
          <figure><img src={event.thumbnail} alt={event.title} className="h-48 w-full object-cover" /></figure>
          <div className="card-body">
            <h2 className="card-title">{event.title}</h2>
            <p>{event.description}</p>
            <p><strong>Location:</strong> {event.location}</p>
            <p><strong>Date:</strong> {event.date?.slice(0, 10)}</p>
            <p><strong>Email:</strong> {event.email}</p>
            <div className="card-actions justify-end">
              <span className="badge badge-primary">{event.type}</span>
            </div>
            {/* <div className="p-6 pt-0">
                    <Link to={`/joinEvent/${event._id}`}>
                        <button className="btn btn-primary w-full">Join Now</button>
                    </Link>
                </div> */}
                <div className="p-6 pt-0">
                                    <Link to={`/events/${event._id}`}>
                                        <button className="btn btn-primary w-full">Details</button>
                                    </Link>
                                </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UpcomingEvents;
