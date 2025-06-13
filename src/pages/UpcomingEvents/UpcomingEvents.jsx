

// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router';
// import useAuth from '../../hooks/useAuth';

// const UpcomingEvents = () => {
//   const [events, setEvents] = useState([]);
//   const {_id} = useAuth

//   useEffect(() => {
//     fetch('http://localhost:3000/events') // Change to your backend URL
//       .then(res => res.json())
//       .then(data => setEvents(data))
//       .catch(err => console.error(err));
//   }, []);

//   return (
//     <div className="grid md:grid-cols-3 gap-6 p-4">
//       {events.map(event => (
//         <div key={event._id} className="card bg-base-100 shadow-xl">
//           <figure><img src={event.thumbnail} alt={event.title} className="h-48 w-full object-cover" /></figure>
//           <div className="card-body">
//             <h2 className="card-title">{event.title}</h2>
//             <p>{event.description}</p>
//             <p><strong>Location:</strong> {event.location}</p>
//             <p><strong>Date:</strong> {event.date?.slice(0, 10)}</p>
//             <p><strong>Email:</strong> {event.email}</p>
//             <div className="card-actions justify-end">
//               <span className="badge badge-primary">{event.type}</span>
//             </div>
//             {/* <div className="p-6 pt-0">
//                     <Link to={`/joinEvent/${event._id}`}>
//                         <button className="btn btn-primary w-full">Join Now</button>
//                     </Link>
//                 </div> */}
//                 <div className="p-6 pt-0">
//                                     <Link to={`/events/${event._id}`}>
//                                         <button className="btn btn-primary w-full">Details</button>
//                                     </Link>
//                                 </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default UpcomingEvents;






import React, { useEffect, useState } from 'react';
import { Link } from 'react-router'; // ✅ use react-router-dom
import useAuth from '../../hooks/useAuth';

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const { user } = useAuth(); // if needed

  const fetchEvents = async () => {
    let url = 'http://localhost:3000/events?';

    if (selectedType) url += `type=${selectedType}&`;
    if (searchText) url += `search=${searchText}`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error('Failed to load events:', err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [selectedType]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  return (
    <div className="p-6 max-w-6xl mx-auto bg-gray-800 mt-5">
      {/* 🔍 Search and Filter */}
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
        <input
          type="text"
          placeholder="Search by event name or title..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="input input-bordered w-full sm:w-1/2"
        />

          <button type="submit" className="btn btn-primary w-full sm:w-auto">Search</button>


        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="select select-bordered w-full sm:w-1/4"
        >
          <option value="">All Types</option>
          <option value="Cleanup">Cleanup</option>
          <option value="Plantation">Plantation</option>
          <option value="Donation">Donation</option>
          <option value="Workshop">Workshop</option>
        </select>

        {/* <button type="submit" className="btn btn-primary w-full sm:w-auto">Search</button> */}
      </form>

      {/* 🗓️ Events Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {events.map(event => (
          <div key={event._id} className="card bg-base-100 shadow-xl">
            <figure><img src={event.thumbnail} alt={event.title} className="h-48 w-full object-cover" /></figure>
            <div className="card-body">
              <h2 className="card-title">{event.title}</h2>
              <p>{event.description}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
              <p><strong>Email:</strong> {event.email}</p>
              <div className="card-actions justify-end">
                <span className="badge badge-primary">{event.type}</span>
              </div>
              <div className="pt-4">
                <Link to={`/events/${event._id}`}>
                  <button className="btn btn-primary w-full">Details</button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {events.length === 0 && (
        <p className="text-center mt-10 text-gray-400">No matching events found.</p>
      )}
    </div>
  );
};

export default UpcomingEvents;

