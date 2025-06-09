import React, { use } from 'react';
import { NavLink } from 'react-router';
import { AuthContext } from '../contex/AuthContex/AuthContext';


const Navbar = () => {
  const {user, signOutUser} = use(AuthContext);

  const handleSignOut = () =>{
    signOutUser()
    .then(()=>{
      console.log('sign out user');
    })
    .catch(error=>{
      console.log(error);
    })
  }

  const activeStyle = {
  textDecoration: 'underline',
  color: 'red',
};

    const links = <>
    <NavLink to='/' style={({ isActive }) =>
          isActive ? activeStyle : undefined
        }>Home</NavLink>
    <NavLink to='/upcomingEvents' style={({ isActive }) =>
          isActive ? activeStyle : undefined
        }>Upcoming Events</NavLink>
    </>
    return (
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-y-2 ">
        {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Social Events</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 gap-x-4">
      {links}
    </ul>
  </div>
  <div className="navbar-end">
    {
      user ? <button onClick={handleSignOut} className='btn'>Log Out</button> :
      <>
      <NavLink className='btn' style={({ isActive }) =>
          isActive ? activeStyle : undefined
        } to='/login'>Login</NavLink>
      <NavLink className='btn' style={({ isActive }) =>
          isActive ? activeStyle : undefined
        } to='/register'>Register</NavLink>
      </>
    }
    
  </div>
</div>
    );
};

export default Navbar;







// import { Link, NavLink } from "react-router";
// import { useContext } from "react";
// import { AuthContext } from "../providers/AuthProvider"; // adjust path
// import { FaUserCircle } from "react-icons/fa";

// const Navbar = () => {
//   const { user, logOut } = useContext(AuthContext);

//   const handleLogout = () => {
//     logOut().catch(err => console.log(err));
//   };

//   const navLinks = (
//     <>
//       <li><NavLink to="/events">Upcoming Events</NavLink></li>
//       {user && (
//         <>
//           <li><NavLink to="/create-event">Create Event</NavLink></li>
//           <li><NavLink to="/manage-events">Manage Events</NavLink></li>
//           <li><NavLink to="/joined-events">Joined Events</NavLink></li>
//         </>
//       )}
//     </>
//   );

//   return (
//     <div className="navbar bg-base-100 shadow-md px-4">
//       <div className="flex-1">
//         <Link to="/" className="text-xl font-bold text-primary">SocialEvents</Link>
//       </div>

//       <div className="flex-none gap-2">
//         <div className="hidden lg:flex">
//           <ul className="menu menu-horizontal px-1">
//             {navLinks}
//           </ul>
//         </div>

//         {/* Conditional rendering based on login */}
//         {!user ? (
//           <Link to="/login" className="btn btn-outline btn-primary">Login</Link>
//         ) : (
//           <div className="dropdown dropdown-end">
//             <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar tooltip tooltip-bottom" data-tip={user.displayName}>
//               <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
//                 {user.photoURL ? (
//                   <img src={user.photoURL} alt="User" />
//                 ) : (
//                   <FaUserCircle className="text-3xl" />
//                 )}
//               </div>
//             </div>
//             <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
//               <li><Link to="/create-event">Create Event</Link></li>
//               <li><Link to="/manage-events">Manage Events</Link></li>
//               <li><Link to="/joined-events">Joined Events</Link></li>
//               <li><button onClick={handleLogout}>Logout</button></li>
//             </ul>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Navbar;
