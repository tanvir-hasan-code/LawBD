import React, { Suspense } from 'react';
import Lawyer from '../Lawyer/Lawyer';

const LawyerList = () => {
	
	const LawyerPromiss = fetch('./lawData.json').then(res => res.json());

	return (
		<div>
			<Suspense fallback={<span className="loading loading-bars loading-xl flex mx-auto my-48"></span>}>
				<Lawyer LawyerPromiss={LawyerPromiss}></Lawyer>
			</Suspense>
		</div>
	);
};

export default LawyerList;