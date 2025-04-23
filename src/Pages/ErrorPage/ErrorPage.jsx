import React from 'react';
import ErrorImage from '../../assets/error-image.avif'
import NavBar from '../../Components/Header/NavBar';
import { Link, useNavigate } from 'react-router';

const ErrorPage = () => {
	const navigate = useNavigate();
	return (
		<div className='md:pb-40'>
			<div >
			<img className=' mx-auto rounded-2xl my-5 w-72 md:w-96' src={ErrorImage} alt="Error-Image" />
			</div>
			<span className='flex justify-around'>
				<button onClick={()=>navigate(-1)} className='btn btn-accent'>Go Back</button>
			<Link to={'/'}><button className='btn  btn-primary'>Go Home</button></Link>
			</span>
		</div>
	);
};

export default ErrorPage;