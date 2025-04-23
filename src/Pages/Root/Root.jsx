import React from 'react';
import NavBar from '../../Components/Header/NavBar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../../Components/Footer/Footer';

const Root = () => {
	const navigation = useNavigation();
	return (
		<div>
			<NavBar></NavBar>
			{
				navigation.state === 'loading'? (<span className="loading loading-bars loading-xl flex mx-auto my-48"></span>): (<Outlet/>)
			}
			<Footer></Footer>
		</div>
	);
};

export default Root;