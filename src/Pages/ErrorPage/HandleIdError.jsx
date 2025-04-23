import React from 'react';
import { Link } from 'react-router';

const HandleIdError = () => {
	return (
		<div className='md:my-48 w-4/12 text-center md:space-y-2 mx-auto'>
			<h1 className='md:font-extrabold md:text-4xl'>No Lawyer Found!!!</h1>
			<p className='font-semibold md:text-gray-500'>No Lawyer Found with this License No - </p>
			<h4 className='font-bold text-gray-600'> Ⓡ BD-2016-102fhfdskf00</h4>
			<Link to={'/'}><button className='btn btn-primary md:mt-10'>View All Lawyers</button></Link>
		</div>
	);
};

export default HandleIdError;