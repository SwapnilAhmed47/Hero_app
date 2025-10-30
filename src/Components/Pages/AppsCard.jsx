import React from 'react';
import appImg from "../../assets/demo-app (1).webp"
import downLoad from "../../assets/icon-downloads.png"
import ratingIcon from "../../assets/icon-ratings.png"
import { Link } from 'react-router';
import useProducts from '../../Hooks/useProduct';
import LoadingSpinner from './LoadingSpinner';

const AppsCard = ({product}) => {
    const {products, loading, error} = useProducts()
    const { title, downloads, ratingAvg, id}=product
    return (
        loading?<LoadingSpinner></LoadingSpinner>:
        <Link to={`/appDetails/${id}`} className='p-3 rounded-sm bg-white space-y-3 w-full hover:scale-105 transition ease-in-out cursor-pointer'>
            <img className='rounded-xl w-full' src={appImg} alt="" />
            <p className='text-[20px] font-medium'>{title}</p>
            <div className='flex justify-between'>
                <button className='flex items-center bg-[#F1F5E8] px-[10px] py-[7px] gap-1 rounded-xl text-[#00D390]'>
                    <img className='h-[15px] w-[15px]' src={downLoad} alt="" />
                    <h1>{downloads}</h1>
                    </button>
                <button className='flex items-center bg-[#FFF0E1] px-[10px] py-[7px] gap-1 rounded-xl text-[#FF8811]'>
                    <img className='h-[15px] w-[15px]' src={ratingIcon}alt="" />
                    <h1>{ratingAvg}</h1>
                    </button>
            </div>
        </Link>
    );
};

export default AppsCard;