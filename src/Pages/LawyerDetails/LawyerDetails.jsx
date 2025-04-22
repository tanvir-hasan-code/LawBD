import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

const LawyerDetails = () => {
	const {id} = useParams();
	const [lawyer, setLawyer] = useState(null);
	const [Loading, setLoading] = useState(true)

	useEffect(() => {
		const fetchLawyerDetails = async () => {
			try {
				const data = await fetch('/lawData.json').then(res => res.json());
				const selectLawyer = data.find(lawyer => lawyer.id === parseInt(id));
				setLawyer(selectLawyer)
				setLoading(false)
			} catch (error) {
				console.log(error)
				setLoading(false)
			}
		}
		fetchLawyerDetails();
		console.log(lawyer)
	}, [id]);

	if(Loading) return <div>Loading.........</div>
	if(!lawyer) return <div>Lawyer Not Found</div>

	return (
		<div className='w-11/12 mx-auto'>
			<div className='md:my-5  bg-base-300 p-5 rounded-2xl'>
			<h1 className='md:text-3xl font-bold text-center my-2 md:my-3'>Lawyer's Profile Details</h1>
			<p className='max-w-4xl text-center mx-auto text-gray-400'>A registered and experienced legal professional with a strong background in various areas of law, including criminal, civil, family, and corporate matters. I am dedicated to providing accurate legal advice and representation tailored to each client’s unique situation.</p>
			</div>
			<div>

			</div>
		</div>
	);
};

export default LawyerDetails;