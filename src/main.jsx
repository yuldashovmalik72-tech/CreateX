import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import Events from './Pages/Events.jsx'
import Courses from './Pages/Courses.jsx'
import Blog from './Pages/Blog.jsx'
import Contacts from './Pages/Contacts.jsx'
import Signup from './Pages/Signup.jsx'
import SignIn from './Pages/SignIn.jsx'
import Coursesitem from './Pages/Coursesitem.jsx'
import Eventsitem from './Pages/Eventsitem.jsx'
import Blogitem from './Pages/Blogitem.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children:
      [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/about",
          element: <About />
        },
        {
          path: "/courses",
          element: <Courses />
        },
        {
          path: "/courses/:id",
          element: <Coursesitem />
        },
        {
          path: "/events",
          element: <Events />
        },
        {
          path: "/events/:id",
          element: <Eventsitem />
        },
        {
          path: "/blog",
          element: <Blog />
        },
        {
          path: "/blog/:id",
          element: <Blogitem />
        },
        {
          path: "/contacts",
          element: <Contacts />
        },
      ]
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/signin",
    element: <SignIn />,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
