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
import EventDetails from "../pages/EventDetails";
import JoinEvent from "../pages/UpcomingEvents/JoinEvent";
import UpdateEventPage from "../pages/UpdateEventPage";
import ErrorPage from "../ErrorPage";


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
        path: 'createEvents/:id',
        element: <PrivateRoute><CreateEvents></CreateEvents></PrivateRoute>
      },
      {
        path: 'manageEvents',
        element: <PrivateRoute><ManageEvents></ManageEvents></PrivateRoute>
      },
      {
        path: 'joinedEvents',
        element: <PrivateRoute><JoinedEvents></JoinedEvents></PrivateRoute>
      },
      {
        path: '/events/:id',
        element: <PrivateRoute><EventDetails></EventDetails></PrivateRoute>,
        loader: ({params}) => fetch(`https://social-events-server.vercel.app/events/${params.id}`)
      },
      {
        path: 'joinEvent/:id',
        element: <PrivateRoute><JoinEvent></JoinEvent></PrivateRoute>
      },
      {
        path: 'updateEventPage/:id',
        element: <PrivateRoute><UpdateEventPage></UpdateEventPage></PrivateRoute>,
        loader: ({params}) => fetch(`https://social-events-server.vercel.app/events/${params.id}`)
      },
      {
            path: '*',
            element: <ErrorPage></ErrorPage>
        }

      
    ]
  },
]);

export default router;