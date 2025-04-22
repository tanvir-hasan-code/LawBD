import React from 'react';
import ErrorImage from '../../assets/error-image.avif'
import NavBar from '../../Components/Header/NavBar';
import { Link, useNavigate } from 'react-router';

const ErrorPage = () => {
	const navigate = useNavigate();
	return (
		<div>
			<NavBar></NavBar>
			<div >
			<img className='felx mx-auto items-center my-5 w-96' src={ErrorImage} alt="Error-Image" />
			</div>
			<span className='flex justify-around'>
				<button onClick={()=>navigate(-1)} className='btn btn-dash btn-accent'>Go Back</button>
			<Link to={'/'}><button className='btn  btn-primary'>Go Home</button></Link>
			</span>
		</div>
	);
};

export default ErrorPage;