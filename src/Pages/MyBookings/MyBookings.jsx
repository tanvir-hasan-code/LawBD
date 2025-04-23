import React, { useEffect, useState } from 'react';
import BookingCard from './BookingCard';
import NoBookingCard from './NoBookingCard';
import { useLocation } from 'react-router';

const MyBookings = () => {
	const location = useLocation();
	const [bookedLawyers, setBookedLawyers] = useState([]);
	const [noBookings, setBookings] = useState(false);

	useEffect(() => {
		const getBookings = async () => {
			const getId = JSON.parse(localStorage.getItem('appointments')) || [];

			if (getId.length === 0) {
				setBookings(true);
				setBookedLawyers([]);
				return;
			} else {
				setBookings(false)
			}

			const allLawyers = await fetch('/lawData.json').then(res => res.json());
			const filterId = allLawyers.filter(lawyer => getId.includes(lawyer.id));
			setBookedLawyers(filterId)
		}
		getBookings();
	},[location.pathname])
	return (
		<div>
			{
				noBookings ? <NoBookingCard /> : (<div>
					{
					bookedLawyers.map(lawyer => <BookingCard key={lawyer.id} lawyer={lawyer}></BookingCard> )
				}
				</div>) 
			}
		</div>
	);
};

export default MyBookings;