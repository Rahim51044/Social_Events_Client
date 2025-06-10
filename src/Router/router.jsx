import {
  createBrowserRouter,
} from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import UpcomingEvents from "../pages/UpcomingEvents/UpcomingEvents";
import Register from "../pages/Register/Register";
import Login from "../pages/Login/Login";
import PrivateRoute from "../PrivateRoute";
import Profile from "../pages/Profile/Profile";
import CreateEvents from "../pages/Profile/CreateEvents";
import ManageEvents from "../pages/Profile/ManageEvents";
import JoinedEvents from "../pages/Profile/JoinedEvents";


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children:[
      {
        index: true,
        Component: Home
      },
      {
        path: 'upcomingEvents',
        element: <UpcomingEvents></UpcomingEvents>
      },
      {
        path: 'register',
        Component: Register
      },
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'profile',
        element: <PrivateRoute><Profile></Profile></PrivateRoute>
      },
      {
        path: 'createEvents',
        element: <PrivateRoute><CreateEvents></CreateEvents></PrivateRoute>
      },
      {
        path: 'manageEvents',
        element: <PrivateRoute><ManageEvents></ManageEvents></PrivateRoute>
      },
      {
        path: 'joinedEvents',
        element: <PrivateRoute><JoinedEvents></JoinedEvents></PrivateRoute>
      }
      
    ]
  },
]);

export default router;