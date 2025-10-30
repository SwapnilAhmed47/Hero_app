import React from 'react';
import errAppImg from "../../assets/App-Error.png"
import { Link } from 'react-router';

const ErrorApp = () => {
    return (
        <div>
            <div className='md:p-[100px] p-10 space-y-5'>
                <div className='flex justify-center items-center'>
                    <img src={errAppImg} alt="" />
                </div>
                <div className='text-center'>
                    <h1 className='md:text-[48px] font-semibold'>OPPS!! APP NOT FOUND</h1>
                    <p className='text-[#627382]'>The App you are requesting is not found on our system.  please try another apps</p>
                </div>
                <div className='flex justify-center items-center '>
                    <Link to={'/allApps'} className='btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>Go Back</Link>
                </div>
            </div>
        </div>
    );
};

export default ErrorApp;