import React from 'react';
import ErrorPage from './ErrorPage';
import NavBar from '../../Components/Header/NavBar';

const HandleError = () => {
	return (
		<div>
			<NavBar></NavBar>
			<ErrorPage></ErrorPage>
		</div>
	);
};

export default HandleError;