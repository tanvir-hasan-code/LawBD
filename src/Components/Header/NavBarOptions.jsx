import React from 'react';
import { NavLink } from 'react-router';
import './NavBarOption.css'

const NavBarOptions = () => {
	return (
		<nav className='grid md:flex md:gap-6 items-center'>
		<NavLink to={'/'}>Home</NavLink>
		<NavLink to={'/my-bookings'}>My-Bookings</NavLink>
		<NavLink to={'/blogs'}>Blogs</NavLink>
		<NavLink to={'/contact'}>Contact Us</NavLink>
		</nav>
	);
};

export default NavBarOptions;