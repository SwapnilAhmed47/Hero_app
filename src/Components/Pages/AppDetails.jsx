import React, { useContext, useEffect, useState } from "react";
import useProducts from "../../Hooks/useProduct";
import { useParams } from "react-router";
import appImg from "../../assets/demo-app (1).webp";
import download from "../../assets/icon-downloads.png";
import rating from "../../assets/icon-ratings.png";
import review from "../../assets/icon-review.png";
import { ToastContainer, toast } from 'react-toastify';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import LoadingSpinner from "./LoadingSpinner";
import Error from "./Error";
import { AuthContext } from "./Context";


const getAppsFromStorage = () => {
  try {
    const data = localStorage.getItem('app');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error( e);
    return [];
  }
};

const AppDetails = () => {
  const { toggle, setToggle } = useContext(AuthContext);
  const { id } = useParams();
  const { products, loading, error } = useProducts();

  const mainProduct = products.length !== 0
    ? products.find((product) => product.id === parseInt(id))
    : null;

  useEffect(() => {
    const existingList = getAppsFromStorage();
    const isInstalled = mainProduct
      ? existingList.some(p => p.id === mainProduct.id)
      : false;
    setToggle(isInstalled);
  }, [id, mainProduct, setToggle]);

  if (loading) return <LoadingSpinner />;
  if (error || !mainProduct) return <Error />;

  const {
    companyName,
    description,
    downloads,
    image,
    ratingAvg,
    reviews,
    size,
    title,
    ratings,
  } = mainProduct;

 
  const handleClick = () => {
    setToggle(true);
    const existingList = getAppsFromStorage();

    if (existingList.some(p => p.id === mainProduct.id)) {
      toast.warning("Already Installed");
      return;
    }

    const updatedList = [...existingList, mainProduct];
    localStorage.setItem('app', JSON.stringify(updatedList));
    toast.success(`✅ ${mainProduct.title} installed successfully!!`);
  };


  const handleRemove = (id) => {
    setToggle(false);
    const existingList = getAppsFromStorage();
    const updatedList = existingList.filter(p => p.id !== id);
    localStorage.setItem('app', JSON.stringify(updatedList));
  };

  return (
    <div className="p-[30px] md:p-[80px]">
      <div className="flex flex-col md:flex-row gap-10 items-center">
        <div>
          <img className="md:h-[350px] md:w-[450px]" src={appImg} alt={title} />
        </div>
        <div className="w-full space-y-7">
          <div className="space-y-2">
            <h1 className="text-[32px] font-bold">{title}</h1>
            <p className="text-[rgb(98,115,130)]">
              Developed by <span className="text-[#632EE3]">{companyName}</span>
            </p>
          </div>

          <p className="border border-[#a8afb6]"></p>

          <div className="flex gap-9 md:gap-15">
            <div>
              <img className="h-[40px] w-[40px]" src={download} alt="" />
              <p className="mt-1 md:mt-4">Downloads</p>
              <h1 className="text-[20px] md:text-[40px] font-extrabold">{downloads}</h1>
            </div>
            <div>
              <img className="h-[40px] w-[40px]" src={rating} alt="" />
              <p className="mt-1 md:mt-4">Average Rating</p>
              <h1 className="text-[20px] md:text-[40px] font-extrabold">{ratingAvg}</h1>
            </div>
            <div>
              <img className="h-[40px] w-[40px]" src={review} alt="" />
              <p className="mt-1 md:mt-4">Total Reviews</p>
              <h1 className="text-[20px] md:text-[40px] font-extrabold">{reviews}</h1>
            </div>
          </div>

          <div>
            <button
              onClick={handleClick}
              className="btn text-[20px] p-5 bg-[#00D390] text-white"
            >
              {toggle ? "Installed" : `Install Now (${size}) MB)`}
            </button>
          </div>
        </div>
      </div>

      <p className="border border-[#a8afb6] my-[40px]"></p>

      <h1 className="font-bold text-[24px]">Ratings</h1>

      <div className="py-10 w-full">
        <ResponsiveContainer className="sm:h-[200]" width="100%" height={300}>
          <BarChart layout="vertical" data={Array.isArray(ratings) ? ratings : []} margin={{}}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" dataKey="count" />
            <YAxis type="category" dataKey="name" />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#FF8811" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <ToastContainer />
    </div>
  );
};

export default AppDetails;
