import React, { use } from "react";
import { Link } from "react-router";

const ManageEventList = ({ eventsCreatedByEmail }) => {
  const events = use(eventsCreatedByEmail);
  return (
    <div className="px-10">
      <h1 className="text-3xl">My create Events: {events.length}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {events.map((event) => (
          <div key={event._id}>
            <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-gray-800 transition-all hover:shadow-xl">
              <img
                className="w-full h-48 object-cover"
                src={event.thumbnail}
                alt={event.title}
              />
              <div className="p-5">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {event.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {event.description}
                </p>
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  📍 <span className="font-medium">{event.location}</span>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  🗓️ <span className="font-medium">{event.date}</span>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  📧 <span className="font-medium">{event.email}</span>
                </div>
                <span className="inline-block px-3 py-1 text-sm font-semibold text-white bg-blue-600 rounded-full">
                  {event.type}
                </span>
              </div>
              <div className="py-5">
                <Link to={`/updateEventPage/${event._id}`}>
                  <button className="btn btn-primary w-full">
                    Update Event
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageEventList;
