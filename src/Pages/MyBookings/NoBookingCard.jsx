import React from 'react';
import NoAppointment from '../../assets/No-appointment.jpeg'
const NoBookingCard = () => {
	return (
		<div>
			<img src={NoAppointment} alt="No-Appointment-Image" />
			<h1>No Booking Card</h1>
		</div>
	);
};

export default NoBookingCard;