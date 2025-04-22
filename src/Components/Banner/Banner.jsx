import React from 'react';
import BannerImage from '../../assets/banner-img-1.png';

const Banner = () => {
	return (
		<div className="relative max-w-11/12 mx-auto my-2 md:my-5">
			<img
				className="w-full h-full object-cover rounded-2xl"
				src={BannerImage}
				alt="Banner-Image"
			/>
			
			<div className="absolute inset-0 flex flex-col items-center justify-center text-center max-w-[750px] mx-auto px-3 ">
				<h1 className="text-white font-semibold md:font-bold text-xl md:text-2xl md:text-4xl md:mb-4">
					It avoids subjective claims or exaggeration that might raise red flags legally
				</h1>
				<p className="text-gray-400  text-xs max-w-xl">
					Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments and receive quality care you can trust.
				</p>
			</div>
		</div>
	);
};

export default Banner;
