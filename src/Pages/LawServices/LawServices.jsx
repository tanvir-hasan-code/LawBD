import React from 'react';
import LawyerImage from '../../assets/success-doctor.png'
import ReviewImage from '../../assets/success-review.png'
import CaseImage from '../../assets/success-patients.png'
import StuffsImage from '../../assets/success-staffs.png'
import CountUp from 'react-countup';

const LawServices = () => {
	return (
		<div className='w-11/12 mx-auto'>
			<h1 className='text-3xl font-bold text-center md:my-5'>We Provide Best Law Services</h1>
			<p className='text-gray-500 text-center'>Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience. </p>
			<div className='grid grid-cols-2 md:grid-cols-4 gap-5 my-4 md:my-8 md:w-9/12 mx-auto'>
				<div className='bg-base-400 rounded-2xl p-5 grid gap-3 shadow-2xl border border-base-600'>
					<img src={LawyerImage} alt="LawyerImage" />
					<h1 className='text-3xl font-bold'><CountUp end={199} duration={20}></CountUp>+</h1>
					<p className='text-gray-500'>Total Lawyer</p>
				</div>
				<div className='bg-base-400 rounded-2xl p-5 grid gap-3 shadow-2xl border border-base-600'>
					<img src={ReviewImage} alt="LawyerImage" />
					<h1 className='text-3xl font-bold'><CountUp end={467} duration={20}></CountUp>+</h1>
					<p className='text-gray-500'>Total Review</p>
				</div>
				<div className='bg-base-400 rounded-2xl p-5 grid gap-3 shadow-2xl border border-base-600'>
					<img src={CaseImage} alt="LawyerImage" />
					<h1 className='text-3xl font-bold'><CountUp end={1908} duration={20}></CountUp>+</h1>
					<p className='text-gray-500'>Cases Initiated</p>
				</div>
				<div className='bg-base-400 rounded-2xl p-5 grid gap-3 shadow-2xl border border-base-600'>
					<img src={StuffsImage} alt="LawyerImage" />
					<h1 className='text-3xl font-bold'><CountUp end={296} duration={20}></CountUp>+</h1>
					<p className='text-gray-500'>Total Stuffs</p>
				</div>
			</div>
		</div>
	);
};

export default LawServices;