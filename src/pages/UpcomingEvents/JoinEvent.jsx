// import React from 'react';
// import { useParams } from 'react-router';
// import useAuth from '../../hooks/useAuth';
// import axios from 'axios';
// import Swal from 'sweetalert2';

// const JoinEvent = () => {
//     const {id: eventId} =useParams()
//     const {user} = useAuth();
//     console.log(eventId, user);

//     const handleJoinEvents = e =>{
//         e.preventDefault();
//         const form = e.target;
//         const name = form.name.value;
//         const mobile = form.mobile.value;
//         const facebook = form.facebook.value;
//         console.log(name, mobile, facebook);

//         const joinApplication = {
//             eventId,
//             email: user.email,
//             title: user.title,
//             location: user.location,
//             date: user.date,
//             name,
//             mobile,
//             facebook
//         }

//         axios.post('https://social-events-server.vercel.app/joinApplications', joinApplication)
//         .then(res=>{
//             console.log(res.data);
//             if(res.data.insertedId){
//                 Swal.fire({
//                 position: "top-end",
//                 icon: "success",
//                 title: "You have joined successfully ",
//                 showConfirmButton: false,
//                 timer: 1500
// });

//             }
//         })
//         .catch(error=>{
//             console.log(error);
//         })
//     }


//     return (
//         <div>
//             <div className="max-w-md mx-auto mt-10 p-6 bg-base-100 rounded-xl shadow">
//       <h2 className="text-4xl font-bold mb-4 text-center">Join now</h2>
//       <form onSubmit={handleJoinEvents} className="space-y-4">
//         <div>
//           <label className="block mb-1 font-medium">Name</label>
//           <input
//             type="text"
//             name="name"
//             placeholder="Enter your name"
//             className="input input-bordered w-full"
//             required
//           />
//         </div>

//         <div>
//           <label className="block mb-1 font-medium">Mobile Number</label>
//           <input
//             type="tel"
//             name="mobile"
//             placeholder="Enter your mobile number"
//             className="input input-bordered w-full"
//             required
//           />
//         </div>

//         <div>
//           <label className="block mb-1 font-medium">Facebook Profile URL</label>
//           <input
//             type="url"
//             name="facebook"
//             placeholder="Enter your Facebook profile URL"
//             className="input input-bordered w-full"
//           />
//         </div>

//         <button type="submit" className="btn btn-primary w-full">
//           Submit
//         </button>
//       </form>
//     </div>
//         </div>
//     );
// };

// export default JoinEvent;


import React from 'react';
import { useParams, useNavigate } from 'react-router';
import useAuth from '../../hooks/useAuth';
import axios from 'axios';
import Swal from 'sweetalert2';

const JoinEvent = () => {
  const { id: eventId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleJoinEvents = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const mobile = form.mobile.value;
    const facebook = form.facebook.value;

    const joinApplication = {
      eventId,
      email: user.email,
      title: user.title,
      location: user.location,
      date: user.date,
      name,
      mobile,
      facebook
    };

    axios.post('https://social-events-server.vercel.app/joinApplications', joinApplication)
      .then(res => {
        if (res.data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "You have joined successfully",
            showConfirmButton: false,
            timer: 1500
          }).then(() => {
            navigate('/joinedEvents'); 
          });
        }
      })
      .catch(error => {
        console.log(error);
      });
  };

  return (
    <div>
      <div className="max-w-md mx-auto mt-10 p-6 bg-base-100 rounded-xl shadow">
        <h2 className="text-4xl font-bold mb-4 text-center">Join now</h2>
        <form onSubmit={handleJoinEvents} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              placeholder="Enter your mobile number"
              className="input input-bordered w-full"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Facebook Profile URL</label>
            <input
              type="url"
              name="facebook"
              placeholder="Enter your Facebook profile URL"
              className="input input-bordered w-full"
            />
          </div>

          <button type="submit" className="btn btn-primary w-full">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default JoinEvent;
