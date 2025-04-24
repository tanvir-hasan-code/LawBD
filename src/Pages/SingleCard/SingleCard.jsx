import React from 'react';
import { useNavigate } from 'react-router';

const SingleCard = ({ data }) => {
	const navigate = useNavigate();
	const { name, specialty, license, experience, image, status, education } = data;
	const handleViewDetails = () => {
		navigate(`/lawyer-details/${data.id}`)
	}

	return (
		<div className='flex gap-8 border rounded-2xl p-2 items-center bg-base-200'>
			<img className='h-[160px] w-[130px] object-cover rounded-2xl' src={image} alt="Lawyer-Image"/>
			<div className='flex flex-col flex-1 gap-1'>
				<span className='flex gap-3 flex-col md:flex-row'>
					<p className='bg-green-100 px-3 rounded-full text-green-500 text-center grid items-center'>{status}</p>
					<p className='bg-blue-100 px-3 rounded-full text-blue-500 text-center'>{experience}</p>

				</span>
				<h1 className='text-2xl font-bold mt-2'>{name}<small className='text-xs md:ml-2 font-normal text-gray-400'>( {education} )</small></h1>
				<h5 className='text-gray-500'>{specialty}</h5>
				<p className='text-gray-400'>Ⓡ License No: {license}</p>
				<button onClick={handleViewDetails} className='btn btn-dash btn-info rounded-full'>View Details</button>
			</div>
		</div>
	);
};

export default SingleCard;