import React, { useState } from 'react';
import useProducts from '../../Hooks/useProduct';
import AppsCard from './AppsCard';
import LoadingSpinner from './LoadingSpinner';
import Error from './Error';



const Apps = () => {

    const [search, setSearch] = useState('')
    const {products, loading, error} = useProducts()
    const term = search.trim().toLocaleLowerCase()
    const searchedProducts = term?products.filter(product => product.title.toLocaleLowerCase().includes(term)):products

    if (loading) return <LoadingSpinner />;
    if (error) return <Error />;

    return (
        <div className='mt-10'>
            <h1 className='font-bold text-[48px] text-center'>Our All Applications</h1>
            <p className='text-[#627382] text-center'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className='flex flex-col md:flex-row items-center justify-between mt-10 max-w-7xl mx-auto'>
                <h1 className='md:text-4xl font-semibold mb-5 md:mb-0'>({searchedProducts.length}) Apps Found</h1>
                <label className='input border'>
                    <input value={search} onChange={(e)=>setSearch(e.target.value)} type="search" placeholder='Search Apps' />
                </label>
            </div>
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-12 px-3 md:p-0 mt-10">
            {
               searchedProducts.length!==0?searchedProducts.map(product => <AppsCard key={product.id} product={product}></AppsCard>):<h1 className='md:text-4xl font-semibold'>No Apps Found</h1>
            }
            </div>
        </div>
    );
};

export default Apps;