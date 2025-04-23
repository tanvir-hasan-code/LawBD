import React from 'react';

const BookingCard = ({lawyer, handleCancel}) => {
	const { id ,name, consultation_fee, specialty, education, experience } = lawyer;
	return (
		<div className='flex flex-col space-y-2 md:space-y-5 bg-base-200 rounded-2xl md:py-5 md:px-10 px-5 py-3 border border-base-600'>
			<p className='bg-green-200 max-w-48 px-4 rounded-full'>{experience}</p>
			<h1 className='md:text-2xl md:font-semibold'>{name} <small className='font-normal text-xs'>{education || "N/A"}</small> </h1>
			<div className='flex justify-between border-b border-t border-dashed py-4 border-gray-400 '>
				<p>{specialty}</p>
				<p>Appointment Fee : {consultation_fee} </p>
			</div>
				<button onClick={()=>handleCancel(id)} className='btn btn-error btn-outline rounded-full'>Cancel Appointment</button>
		</div>
	);
};

export default BookingCard;