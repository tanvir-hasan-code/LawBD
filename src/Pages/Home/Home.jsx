import React from 'react';
import Banner from '../../Components/Banner/Banner';
import LawServices from '../LawServices/LawServices';
import LawyerContainer from '../LawyerContainer/LawyerContainer';

const Home = () => {
	return (
		<div>
			<Banner></Banner>
			<LawyerContainer></LawyerContainer>
			<LawServices></LawServices>
		</div>
	);
};

export default Home;