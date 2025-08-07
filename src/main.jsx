import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from './components/Header.jsx'
import CreateTrip from './create-trip/index.jsx'
import { ToastContainer } from 'react-toastify'
import { GoogleOAuthProvider } from '@react-oauth/google'
import ViewTrip from './view-trip/[tripId]/index.jsx'
import Mytrips from './my-trips/index.jsx'
const router=createBrowserRouter([
  {
    path:"/",
    element:<App/>
  },
  {
    path:"create-trip",
    element:<CreateTrip/>
  },{
    path:"view-trip/:tripId",
    element:<ViewTrip/>
  },{
    path:'my-trips',
    element:<Mytrips/>
  }

]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <GoogleOAuthProvider clientId={import.meta.env.VITE_CLIENT_ID}>
     <Header/>
    <ToastContainer/>
   <RouterProvider router={router}/>
   </GoogleOAuthProvider>
  </StrictMode>,
)
