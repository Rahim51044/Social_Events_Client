// // import React from 'react';

// // const UpdateEventPage = () => {
// //     return (
// //         <div>
// //             UpdateEventPage
// //         </div>
// //     );
// // };

// // export default UpdateEventPage;



// import React, { useEffect, useState } from 'react';
// import { useNavigate, useParams } from 'react-router';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
// import useAuth from '../hooks/useAuth';

// const UpdateEventPage = () => {
// //   const { user } = useContext(AuthContext);
// const {user} = useAuth()
//   const navigate = useNavigate();
//   const { id } = useParams(); // event id from route

//   const [eventData, setEventData] = useState({
//     title: '',
//     description: '',
//     type: '',
//     thumbnail: '',
//     location: '',
//     date: null,
//   });

//   const [error, setError] = useState('');
//   const [successMsg, setSuccessMsg] = useState('');

//   useEffect(() => {
//     // Fetch existing event details by ID
//     const fetchEvent = async () => {
//       try {
//         const res = await fetch(`http://localhost:3000/events/${id}`);
//         const data = await res.json();
//         setEventData({
//           title: data.title,
//           description: data.description,
//           type: data.type,
//           thumbnail: data.thumbnail,
//           location: data.location,
//           date: new Date(data.date),
//         });
//       } catch (err) {
//         setError('Failed to load event data.');
//       }
//     };

//     fetchEvent();
//   }, [id]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setEventData({ ...eventData, [name]: value });
//   };

//   const handleDateChange = (date) => {
//     setEventData({ ...eventData, date });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!eventData.date || eventData.date <= new Date()) {
//       setError('Please select a future date.');
//       return;
//     }

//     try {
//       const res = await fetch(`http://localhost:3000/events/${id}`, {
//   method: 'PUT',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({
//     ...eventData,
//     email: user?.email,
//   }),
// });

//       if (res.ok) {
//         setSuccessMsg('Event updated successfully!');
//         setTimeout(() => navigate('/upcomingEvents'), 1500);
//       } else {
//         setError('Failed to update event');
//       }
//     } catch (err) {
//       setError('Something went wrong');
//       console.error(err);
//     }
//   };

//   return (
//     <div className="max-w-2xl mx-auto mt-10 p-6 bg-base-100 shadow rounded">
//       <h2 className="text-2xl font-bold mb-4">Update Event</h2>

//       {error && <p className="text-red-500 mb-2">{error}</p>}
//       {successMsg && <p className="text-green-600 mb-2">{successMsg}</p>}

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label htmlFor="title" className="block mb-1 font-medium">Event Title</label>
//           <input
//             type="text"
//             id="title"
//             name="title"
//             className="input input-bordered w-full"
//             value={eventData.title}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="description" className="block mb-1 font-medium">Event Description</label>
//           <textarea
//             id="description"
//             name="description"
//             className="textarea textarea-bordered w-full"
//             value={eventData.description}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="type" className="block mb-1 font-medium">Event Type</label>
//           <select
//             id="type"
//             name="type"
//             className="select select-bordered w-full"
//             value={eventData.type}
//             onChange={handleChange}
//           >
//             <option value="Cleanup">Cleanup</option>
//             <option value="Plantation">Plantation</option>
//             <option value="Donation">Donation</option>
//             <option value="Workshop">Workshop</option>
//           </select>
//         </div>

//         <div>
//           <label htmlFor="thumbnail" className="block mb-1 font-medium">Thumbnail Image URL</label>
//           <input
//             type="text"
//             id="thumbnail"
//             name="thumbnail"
//             className="input input-bordered w-full"
//             value={eventData.thumbnail}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="location" className="block mb-1 font-medium">Location</label>
//           <input
//             type="text"
//             id="location"
//             name="location"
//             className="input input-bordered w-full"
//             value={eventData.location}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="date" className="block mb-1 font-medium">Event Date</label>
//           <DatePicker
//             selected={eventData.date}
//             onChange={handleDateChange}
//             className="input input-bordered w-full"
//             placeholderText="Select Event Date"
//             minDate={new Date()}
//             dateFormat="yy-MM-dd"
//             id="date"
//             required
//           />
//         </div>

//         <div>
//           <label htmlFor="email" className="block mb-1 font-medium">Organizer Email</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             className="input input-bordered w-full cursor-not-allowed"
//             value={user?.email || ''}
//             readOnly
//           />
//         </div>

//         <button type="submit" className="btn btn-primary w-full">
//           Save change
//         </button>
//       </form>
//     </div>
//   );
// };

// export default UpdateEventPage;



import React, { useEffect, useState } from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import useAuth from '../hooks/useAuth';
import Swal from 'sweetalert2';

const UpdateEventPage = () => {
    const data = useLoaderData();
    console.log(data);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    type: '',
    thumbnail: '',
    location: '',
    date: null,
  });

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`http://localhost:3000/events/${id}`);
        const data = await res.json();
        setEventData({
          title: data.title,
          description: data.description,
          type: data.type,
          thumbnail: data.thumbnail,
          location: data.location,
          date: new Date(data.date),
        });
      } catch (err) {
        setError('Failed to load event data.');
      }
    };

    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData({ ...eventData, [name]: value });
  };

  const handleDateChange = (date) => {
    setEventData({ ...eventData, date });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!eventData.date || eventData.date <= new Date()) {
    setError('Please select a future date.');
    return;
  }

  // Convert to local YYYY-MM-DD format manually
const formattedDate = eventData.date.toLocaleDateString('en-CA'); // 'YYYY-MM-DD'

  try {
    const res = await fetch(`http://localhost:3000/events/${data._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...eventData,
        email: user?.email,
        date: formattedDate, // Local format
      }),
    });

    if (res.ok) {
      setSuccessMsg('Event updated successfully!');
      Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Save change successfully",
  showConfirmButton: false,
  timer: 1500
});
      setTimeout(() => navigate('/manageEvents'), 1000);
    } else {
      const errData = await res.json();
      setError(errData.message || 'Failed to update event');
    }
  } catch (err) {
    console.error(err);
    setError('Something went wrong while updating.');
  }
};


  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-base-100 shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Update Event</h2>

      {error && <p className="text-red-500 mb-2">{error}</p>}
      {successMsg && <p className="text-green-600 mb-2">{successMsg}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block mb-1 font-medium">Event Title</label>
          <input
            type="text"
            id="title"
            name="title"
            className="input input-bordered w-full"
            value={eventData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block mb-1 font-medium">Event Description</label>
          <textarea
            id="description"
            name="description"
            className="textarea textarea-bordered w-full"
            value={eventData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="type" className="block mb-1 font-medium">Event Type</label>
          <select
            id="type"
            name="type"
            className="select select-bordered w-full"
            value={eventData.type}
            onChange={handleChange}
            required
          >
            <option value="">Select Type</option>
            <option value="Cleanup">Cleanup</option>
            <option value="Plantation">Plantation</option>
            <option value="Donation">Donation</option>
            <option value="Workshop">Workshop</option>
          </select>
        </div>

        <div>
          <label htmlFor="thumbnail" className="block mb-1 font-medium">Thumbnail Image URL</label>
          <input
            type="text"
            id="thumbnail"
            name="thumbnail"
            className="input input-bordered w-full"
            value={eventData.thumbnail}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="location" className="block mb-1 font-medium">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            className="input input-bordered w-full"
            value={eventData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="date" className="block mb-1 font-medium">Event Date</label>
          <DatePicker
            selected={eventData.date}
            onChange={handleDateChange}
            className="input input-bordered w-full"
            placeholderText="Select Event Date"
            minDate={new Date()}
            dateFormat="yyyy-MM-dd"
            id="date"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="block mb-1 font-medium">Organizer Email</label>
          <input
            type="email"
            id="email"
            name="email"
            className="input input-bordered w-full cursor-not-allowed"
            value={user?.email || ''}
            readOnly
          />
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Save Change
        </button>
      </form>
    </div>
  );
};

export default UpdateEventPage;
