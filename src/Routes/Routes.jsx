import React from 'react';
import { createBrowserRouter } from 'react-router';
import Home from '../Pages/Home/Home';
import MyBookings from '../Pages/MyBookings/MyBookings';
import Blogs from '../Pages/Blogs/Blogs';
import ContactUs from '../Pages/ContactUs/ContactUs';
import Root from '../Pages/Root/Root';
import LawyerDetails from '../Pages/LawyerDetails/LawyerDetails';
import HandleError from '../Pages/ErrorPage/HandleError';
import HandleIdError from '../Pages/ErrorPage/HandleIdError';
const router = createBrowserRouter([
	{
	  path: "/",
	  Component: Root,
	  errorElement: <HandleError/>,
	  children: [
		{
		  index: true,
		  Component: Home,
		},
		{
		  path: "/my-bookings",
		  Component: MyBookings,
		},
		{
		  path: "/blogs",
		  Component: Blogs,
		},
		{
		  path: "/contact",
		  Component: ContactUs,
		  },
		  {
			  path: "/lawyer-details/:id",
			  Component: LawyerDetails
		  },
		  {
			path: "/id-error",
			Component: HandleIdError,
		  }
	  ],
	},
  ]);


export default router;