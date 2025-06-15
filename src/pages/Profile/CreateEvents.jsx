import React, { use, useState } from "react";
import { useNavigate } from "react-router";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { AuthContext } from "../../contex/AuthContex/AuthContext";
import Swal from "sweetalert2";

const CreateEvents = () => {
  const { user } = use(AuthContext);
  const navigate = useNavigate();

  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    type: "Event_Type",
    thumbnail: "",
    location: "",
    date: null,
  });

  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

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
      setError("Please select a future date.");
      return;
    }

    const newEvent = {
      ...eventData,
      email: user?.email,
    };

    try {
      const res = await fetch(
        "https://social-events-server.vercel.app/events",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newEvent),
        }
      );

      if (res.ok) {
        setSuccessMsg("Event created successfully!");
        setTimeout(() => navigate("/upcomingEvents"), 1500);
        Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Event created successfully!",
  showConfirmButton: false,
  timer: 1500
});
      } else {
        setError("Failed to create event");
      }
    } catch (err) {
      setError("Something went wrong");
      console.error(err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-base-100 shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Create New Event</h2>

      {error && <p className="text-red-500 mb-2">{error}</p>}
      {successMsg && <p className="text-green-600 mb-2">{successMsg}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block mb-1 font-medium">
            Event Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Event Title"
            className="input input-bordered w-full"
            value={eventData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block mb-1 font-medium">
            Event Description
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Event Description"
            className="textarea textarea-bordered w-full"
            value={eventData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="type" className="block mb-1 font-medium">
            Event Type
          </label>
          <select
            id="type"
            name="type"
            className="select select-bordered w-full"
            value={eventData.type}
            onChange={handleChange}
            required
          >
            <option value="Cleanup">Cleanup</option>
            <option value="Plantation">Plantation</option>
            <option value="Donation">Donation</option>
            <option value="Workshop">Workshop</option>
          </select>
        </div>

        <div>
          <label htmlFor="thumbnail" className="block mb-1 font-medium">
            Thumbnail Image URL
          </label>
          <input
            type="text"
            id="thumbnail"
            name="thumbnail"
            placeholder="Thumbnail Image URL"
            className="input input-bordered w-full"
            value={eventData.thumbnail}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="location" className="block mb-1 font-medium">
            Location
          </label>
          <input
            type="text"
            id="location"
            name="location"
            placeholder="Location"
            className="input input-bordered w-full"
            value={eventData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="date" className="block mb-1 font-medium">
            Event Date
          </label>
          <DatePicker
            selected={eventData.date}
            onChange={handleDateChange}
            className="input input-bordered w-full"
            placeholderText="Select Event Date"
            minDate={new Date()}
            dateFormat="yy-MM-dd"
            id="date"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="block mb-1 font-medium">
            Organizer Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="input input-bordered w-full  cursor-not-allowed"
            value={user?.email || ""}
            readOnly
          />
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Create Event
        </button>
      </form>
    </div>
  );
};

export default CreateEvents;
