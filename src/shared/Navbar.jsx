// import React, { use } from "react";
// import { NavLink } from "react-router";
// import { AuthContext } from "../contex/AuthContex/AuthContext";

// const Navbar = () => {
//   const { user, signOutUser } = use(AuthContext);

//   const handleSignOut = () => {
//     signOutUser()
//       .then(() => {
//         console.log("sign out user");
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   };

//   const activeStyle = {
//     textDecoration: "underline",
//     color: "red",
//   };

//   const links = (
//     <>
//       <NavLink
//         to="/"
//         style={({ isActive }) => (isActive ? activeStyle : undefined)}
//       >
//         Home
//       </NavLink>
//       <NavLink
//         to="/upcomingEvents"
//         style={({ isActive }) => (isActive ? activeStyle : undefined)}
//       >
//         Upcoming Events
//       </NavLink>

//       {user && (
//         <div className="dropdown dropdown-hover">
//           <label tabIndex={0} className="btn btn-ghost p-0 m-0">
//             <NavLink
//               to="/profile"
//               style={({ isActive }) => (isActive ? activeStyle : undefined)}
//               className="px-4"
//             >
//               Profile
//             </NavLink>
//           </label>
//           <ul
//             tabIndex={0}
//             className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52 mt-2 z-[1]"
//           >
//             <li>
//               <NavLink
//                 to="/createEvents"
//                 style={({ isActive }) => (isActive ? activeStyle : undefined)}
//               >
//                 Create Event
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 to="/manageEvents"
//                 style={({ isActive }) => (isActive ? activeStyle : undefined)}
//               >
//                 Manage Events
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 to="/joinedEvents"
//                 style={({ isActive }) => (isActive ? activeStyle : undefined)}
//               >
//                 Joined Events
//               </NavLink>
//             </li>
//           </ul>
//         </div>
//       )}
//     </>
//   );

//   return (
//     <div className="navbar bg-gray-400 shadow-sm">
//       <div className="navbar-start">
//         <div className="dropdown">
//           <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               {" "}
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M4 6h16M4 12h8m-8 6h16"
//               />{" "}
//             </svg>
//           </div>
//           <ul
//             tabIndex={0}
//             className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-y-2 "
//           >
//             {links}
//           </ul>
//         </div>
//         <div className="flex items-center">
//           <img
//             src="https://cdn3.vectorstock.com/i/1000x1000/85/92/social-events-blue-concept-icon-vector-40508592.jpg"
//             alt="Logo"
//             className="w-10 h-10 object-contain"
//           />
//           <a className="btn btn-ghost text-xl text-black">Social Events</a>
//         </div>
//       </div>
//       <div className="navbar-center hidden lg:flex">
//         <ul className="menu menu-horizontal px-1 gap-x-4">{links}</ul>
//       </div>
//       <div className="navbar-end">
//         {user ? (
//           <>
//             <div className="flex items-center gap-2">
//               <img
//                 src={
//                   user.photoURL || "https://i.ibb.co/0ZCv0p5/default-user.png"
//                 }
//                 alt="User"
//                 className="w-8 h-8 rounded-full border"
//                 title={user?.displayName || "Anonymous"}
//               />
//               <button onClick={handleSignOut} className="btn btn-sm">
//                 Logout
//               </button>
//             </div>
//           </>
//         ) : (
//           <>
//             <NavLink
//               className="btn"
//               style={({ isActive }) => (isActive ? activeStyle : undefined)}
//               to="/login"
//             >
//               Login
//             </NavLink>
//             <NavLink
//               className="btn"
//               style={({ isActive }) => (isActive ? activeStyle : undefined)}
//               to="/register"
//             >
//               Register
//             </NavLink>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Navbar;




import React, { use } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../contex/AuthContex/AuthContext";

const Navbar = () => {
  const { user, signOutUser } = use(AuthContext);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        console.log("sign out user");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const activeStyle = {
    textDecoration: "underline",
    color: "red",
  };

  return (
    <div className="navbar bg-gray-400 shadow-sm">
      {/* Navbar Start */}
      <div className="navbar-start">
        {/* Mobile Dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow gap-y-2"
          >
            <li>
              <NavLink to="/" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/upcomingEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Upcoming Events</NavLink>
            </li>
            {user && (
              <li>
                <details >
                  <summary>Profile</summary>
                  <ul className="p-2">
          
                    <li>
                      <NavLink to="/createEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Create Event</NavLink>
                    </li>
                    <li>
                      <NavLink to="/manageEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Manage Events</NavLink>
                    </li>
                    <li>
                      <NavLink to="/joinedEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Joined Events</NavLink>
                    </li>
                  </ul>
                </details>
              </li>
            )}
          </ul>
        </div>

        {/* Logo */}
        <div className="flex items-center">
          <img
            src="https://cdn3.vectorstock.com/i/1000x1000/85/92/social-events-blue-concept-icon-vector-40508592.jpg"
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
          <a className="btn btn-ghost text-xl text-black">Social Events</a>
        </div>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-x-4">
          <li>
            <NavLink to="/" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/upcomingEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Upcoming Events</NavLink>
          </li>
          {user && (
  <li className="dropdown dropdown-hover">
    <label tabIndex={0} className="cursor-pointer flex items-center gap-1">
      Profile
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </label>
    <ul
      tabIndex={0}
      className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52 mt-2 z-[1]"
    >

      <li>
        <NavLink to="/createEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Create Event</NavLink>
      </li>
      <li>
        <NavLink to="/manageEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Manage Events</NavLink>
      </li>
      <li>
        <NavLink to="/joinedEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>Joined Events</NavLink>
      </li>
    </ul>
  </li>
)}

        </ul>
      </div>

      {/* Navbar End */}
     {/* Navbar End */}
<div className="navbar-end">
  {user ? (
    <div className="flex items-center gap-3">
      {/* Dropdown for profile actions */}
      <div className="dropdown dropdown-end">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-ghost btn-circle avatar"
        >
          <div className="w-10 rounded-full border">
            <img
              src={user.photoURL || "https://i.ibb.co/0ZCv0p5/default-user.png"}
              alt="User"
              title={user?.displayName || "Anonymous"}
            />
          </div>
        </div>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
        >
          <li>
            <NavLink to="/createEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
              Create Event
            </NavLink>
          </li>
          <li>
            <NavLink to="/manageEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
              Manage Events
            </NavLink>
          </li>
          <li>
            <NavLink to="/joinedEvents" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
              Joined Events
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Logout button beside avatar */}
      <button onClick={handleSignOut} className="btn btn-sm">
        Logout
      </button>
    </div>
  ) : (
    <>
      <NavLink className="btn" style={({ isActive }) => (isActive ? activeStyle : undefined)} to="/login">
        Login
      </NavLink>
      <NavLink className="btn" style={({ isActive }) => (isActive ? activeStyle : undefined)} to="/register">
        Register
      </NavLink>
    </>
  )}
</div>


    </div>
  );
};

export default Navbar;
