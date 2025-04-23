import React, { useEffect, useState } from 'react';
import BookingCard from './BookingCard';

const MyBookings = () => {
	const [bookedLawyers, setBookedLawyers] = useState([]);

	useEffect(() => {
		const getBookings = async () => {
			const getId = JSON.parse(localStorage.getItem('appointments')) || [];
			const allLawyers = await fetch('/lawData.json').then(res => res.json());
			const filterId = allLawyers.filter(lawyer => getId.includes(lawyer.id));
			setBookedLawyers(filterId)
		}
		getBookings();
	})
	return (
		<div>
			{
				bookedLawyers.map(lawyer => <BookingCard key={lawyer.id} lawyer={lawyer}></BookingCard> )
			}
		</div>
	);
};

export default MyBookings;