



import { use } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from './contex/AuthContex/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user } = use(AuthContext)
  const location = useLocation();

//    if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <span className="loading loading-spinner loading-lg text-success"></span>
//       </div>
//     );
//   }

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  return children;
};

export default PrivateRoute;

