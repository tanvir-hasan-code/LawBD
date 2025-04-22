import React, { use } from 'react';
import SingleCard from '../SingleCard/SingleCard';

const Lawyer = ({ LawyerPromiss }) => {
	const lawData = use(LawyerPromiss);
	return (
		<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5'>
			{
				lawData.map(data => <SingleCard key={data.id} data={data}></SingleCard>)
			}
		</div>
	);
};

export default Lawyer;