import React from 'react';
import { CiCalendarDate } from 'react-icons/ci';

const Blogs = () => {
	return (
		<div className='w-11/12 mx-auto my-2 md:my-8'>
			<h1 className='text-center font-bold text-3xl md:mb-3 text-green-600'>Blogs</h1>
			<p className='text-center max-w-2xl mx-auto text-gray-500'>"Stay informed about legal matters through our blog. Get insights, advice, and expert analysis on laws, rights, and current legal issues."</p>
			<div className='my-3 md:my-8 bg-base-200 p-5 rounded-2xl '>
				<h1 className='font-bold md:text-2xl '>1. What is useState and how does it work in React?</h1>
				<div className='border-b border-t border-dashed py-2 border-gray-400 md:my-3'>
				<p className='font-bold text-xl text-green-600'>Answer</p>
				<p className='text-gray-400 md:text-[1.25rem]'>useState is a React hook that lets you add and manage state in functional components, re-rendering the UI when updated.</p>
				</div>
			<p className='text-xl flex gap-2 items-center font-bold text-gray-400'><CiCalendarDate></CiCalendarDate><span className='text-sm'> Adeded at:</span> <span className='text-sm'>1 Apr 2025</span></p>
			</div>
			<div className='my-3 md:my-8 bg-base-200 p-5 rounded-2xl '>
				<h1 className='font-bold md:text-2xl '>2. What is the purpose of useEffect in React?</h1>
				<div className='border-b border-t border-dashed py-2 border-gray-400 md:my-3'>
				<p className='font-bold text-xl text-green-600'>Answer</p>
				<p className='text-gray-400 md:text-[1.25rem]'>The useEffect hook in React manages side effects in functional components, like fetching data, updating the DOM, or setting timers. It runs after rendering and can depend on specific values. It replaces class-based lifecycle methods and helps handle setup and cleanup logic efficiently in modern React applications.</p>
				</div>
			<p className='text-xl flex gap-2 items-center font-bold text-gray-400'><CiCalendarDate></CiCalendarDate><span className='text-sm'> Adeded at:</span> <span className='text-sm'>1 Apr 2025</span></p>
			</div>
			<div className='my-3 md:my-8 bg-base-200 p-5 rounded-2xl '>
				<h1 className='font-bold md:text-2xl '>3. What is a custom hook in React and when should you use one?</h1>
				<div className='border-b border-t border-dashed py-2 border-gray-400 md:my-3'>
				<p className='font-bold text-xl text-green-600'>Answer</p>
				<p className='text-gray-400 md:text-[1.25rem]'>A custom hook in React is a reusable function that uses built-in hooks like useState, useEffect, etc., to share logic across components. You should use a custom hook when multiple components need the same stateful logic, helping keep your code clean, organized, and easy to maintain.</p>
				</div>
			<p className='text-xl flex gap-2 items-center font-bold text-gray-400'><CiCalendarDate></CiCalendarDate><span className='text-sm'> Adeded at:</span> <span className='text-sm'>1 Apr 2025</span></p>
			</div>
			<div className='my-3 md:my-8 bg-base-200 p-5 rounded-2xl '>
				<h1 className='font-bold md:text-2xl '>4. Difference between controlled and uncontrolled components. Which one is better?</h1>
				<div className='border-b border-t border-dashed py-2 border-gray-400 md:my-3'>
				<p className='font-bold text-xl text-green-600'>Answer</p>
				<p className='text-gray-400 md:text-[1.25rem]'>Controlled components are generally better for most use cases because they offer full control, easier validation, and predictable behavior. However, uncontrolled components are useful for simple forms or when integrating with non-React code.</p>
				</div>
			<p className='text-xl flex gap-2 items-center font-bold text-gray-400'><CiCalendarDate></CiCalendarDate><span className='text-sm'> Adeded at:</span> <span className='text-sm'>1 Apr 2025</span></p>
			</div>
			<div className='my-3 md:my-8 bg-base-200 p-5 rounded-2xl '>
				<h1 className='font-bold md:text-2xl '>5. Tell us something about useFormStatus() in React.</h1>
				<div className='border-b border-t border-dashed py-2 border-gray-400 md:my-3'>
				<p className='font-bold text-xl text-green-600'>Answer</p>
				<p className='text-gray-400 md:text-[1.25rem]'>useFormStatus() is a React hook introduced in React 18 that helps manage the form's submission status. It provides information about whether a form is currently submitting or if it has been submitted successfully or failed. This hook is useful for managing form UI states such as showing loading indicators or displaying success/error messages based on the form's submission status.</p>
				</div>
			<p className='text-xl flex gap-2 items-center font-bold text-gray-400'><CiCalendarDate></CiCalendarDate><span className='text-sm'> Adeded at:</span> <span className='text-sm'>1 Apr 2025</span></p>
			</div>
		</div>
	);
};

export default Blogs;