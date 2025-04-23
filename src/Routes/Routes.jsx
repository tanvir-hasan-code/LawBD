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
			loader: async () => {
			  return new Promise(resolve => {
				setTimeout(() => resolve(null), 500); 
			  });
			}
		  },
		{
		  path: "/my-bookings",
			Component: MyBookings,
			loader: async () => {
				return new Promise(resolve => {
				  setTimeout(() => resolve(null), 500); 
				});
			  }
		},
		{
		  path: "/blogs",
			Component: Blogs,
			loader: async () => {
				return new Promise(resolve => {
				  setTimeout(() => resolve(null), 500); 
				});
			  }
		},
		{
		  path: "/contact",
			Component: ContactUs,
			loader: async () => {
				return new Promise(resolve => {
				  setTimeout(() => resolve(null), 500); 
				});
			  }
		  },
		  {
			  path: "/lawyer-details/:id",
			  Component: LawyerDetails,
			  loader: async () => {
				return new Promise(resolve => {
				  setTimeout(() => resolve(null), 500); 
				});
			  }
		  },
		  {
			path: "/id-error",
			  Component: HandleIdError,
			  loader: async () => {
				return new Promise(resolve => {
				  setTimeout(() => resolve(null), 500); 
				});
			  }
		  }
	  ],
	},
  ]);


export default router;