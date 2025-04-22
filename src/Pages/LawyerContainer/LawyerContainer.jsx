import React from 'react';
import LawyerList from '../LawyerList/LawyerList';

const LawyerContainer = () => {
	return (
		<div className='my-3 md:my-10 w-11/12 mx-auto'>
			<h1 className='text-center md:text-3xl font-semibold md:font-bold md:my-5'>Our Best Lawyers</h1>
			<p className='max-w-4xl text-center mx-auto text-gray-500'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
			<LawyerList></LawyerList>
		</div>
	);
}; 

export default LawyerContainer;