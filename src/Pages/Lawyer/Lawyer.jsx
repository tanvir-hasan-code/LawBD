import React, { use, useState } from 'react';
import SingleCard from '../SingleCard/SingleCard';

const Lawyer = ({ LawyerPromiss }) => {
	const lawData = use(LawyerPromiss);

	const [showAll, setShowAll] = useState(false);

	const visibleData = showAll ? lawData : lawData.slice(0, 6);
	return (
		<div>
			<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:my-6'>
			{
				visibleData.map(data => <SingleCard key={data.id} data={data}></SingleCard>)
			}
			</div>
			<div className='flex justify-center'>
			<button
					className='bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full'
					onClick={() => setShowAll(!showAll)}
				>
					{showAll ? 'Hide Lawyer' : 'Show All Lawyer'}
				</button>
			</div>
		</div>
	);
};

export default Lawyer;