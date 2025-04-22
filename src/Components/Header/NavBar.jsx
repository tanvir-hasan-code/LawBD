import React from 'react';
import { Link } from 'react-router';
import NavBarOptions from './NavBarOptions';
import Logo from '../../assets/logo.png'

const NavBar = () => {
	return (
		<div className="navbar bg-base-100 shadow-sm md:px-7">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <NavBarOptions></NavBarOptions>
      </ul>
        </div>
        <img className='max-w-7 md:max-w-10 mr-2' src={Logo} alt="Logo-Imgae" />
    <Link to={'/'} className='text-xl md:text-2xl font-bold'>Law.BD</Link>
  </div>
  <div className="navbar-center hidden md:flex">
  <NavBarOptions></NavBarOptions>
  </div>
  <div className="navbar-end">
    <a className="btn rounded-full bg-green-600 text-white font-bold">Contact Now</a>
  </div>
</div>
	);
};

export default NavBar;