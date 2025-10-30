import React from 'react';
import error from "../../assets/error-404.png"
import { Link } from 'react-router';

const Error = () => {
    return (
        <div>
            
            <div className='md:p-[100px] p-10 space-y-5'>
                <div className='flex justify-center items-center'>
                    <img src={error} alt="" />
                </div>
                <div className='text-center'>
                    <h1 className='md:text-[48px] font-semibold'>OPPS!! PAGE NOT FOUND</h1>
                    <p className='text-[#627382]'>The page you are looking for is not available.</p>
                </div>
                <div className='flex justify-center items-center '>
                    <Link to={'/'} className='btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>Go Back</Link>
                </div>
            </div>
        </div>
    );
};

export default Error;