import React from 'react';

const BookingCard = ({lawyer}) => {
	const {name} = lawyer;
	return (
		<div>
			<h1>{name}</h1>
		</div>
	);
};

export default BookingCard;