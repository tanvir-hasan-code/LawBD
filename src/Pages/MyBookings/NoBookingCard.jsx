import React from 'react';
import NoAppointment from '../../assets/No-appointment.jpeg'
import { Link } from 'react-router';
const NoBookingCard = () => {
	return (
		<div className='flex flex-col w-11/12 mx-auto md:my-36 md:space-y-6'>
			<img className='w-2/12 mx-auto rounded-2xl' src={NoAppointment} alt="No-Appointment-Image" />
			<h1 className='text-center font-bold md:font-extrabold md:text-3xl'>You Have not Booked any appointment yet.</h1>
			<p className='text-center max-w-xl mx-auto'>"You have no appointments yet. Book a session with an experienced lawyer today — we’re here to help when you need."</p>
			<Link to={'/'}><button  className='btn btn-primary flex mx-auto'>Book an Appointment</button></Link>
		</div>
	);
};

export default NoBookingCard;