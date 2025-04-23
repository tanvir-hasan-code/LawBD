import React from 'react';
import { NavLink } from 'react-router';
import './NavBarOption.css'

const NavBarOptions = () => {
	return (
		<nav className='grid md:flex md:gap-6 items-center'>
		<NavLink className='btn btn-ghost' to={'/'}>Home</NavLink>
		<NavLink className='btn btn-ghost' to={'/my-bookings'}>My-Bookings</NavLink>
		<NavLink className='btn btn-ghost' to={'/blogs'}>Blogs</NavLink>
		<NavLink className='btn btn-ghost' to={'/contact'}>Contact Us</NavLink>
		</nav>
	);
};

export default NavBarOptions;