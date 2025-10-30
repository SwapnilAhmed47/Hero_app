import React from "react";
import playStore from "../../assets/image.png";
import appStore from "../../assets/appstore.png";
import { Link, Links } from "react-router";
import hero from "../../assets/hero.png";
import useProducts from "../../Hooks/useProduct";
import AppsCard from "./AppsCard";
import useToggle from "../../Hooks/useHandleToggle";
import Error from "./Error";
import LoadingSpinner from "./LoadingSpinner";

const Home = () => {
  const { toggle, handleToggle } = useToggle(1);
  const { products, loading, error } = useProducts();
  const homeProducts = products.slice(0, 8);
  console.log(products);

  if (loading) return <LoadingSpinner></LoadingSpinner>;
  if (error) return <Error></Error>;
  return error != null ? (
    <Error></Error>
  ) : (
    <div className="mt-10">
      <div className="space-y-8">
        <h1 className="text-[72px] font-bold text-center leading-20">
          We Build <br /> <span className="text-[#632EE3]">Productive</span>{" "}
          Apps
        </h1>
        <p className="text-center text-[#627382]">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting <br />
          Our goal is to turn your ideas into digital experiences that truly
          make an impact.
        </p>
      </div>
      <div className="flex justify-center items-center">
        <div className="flex gap-[16px] mt-8">
          <Link
            to={"https://play.google.com/store/games?hl=en"}
            className="btn py-6 px-5"
          >
            <img className="h-[30px] w-[30px]" src={playStore} alt="" />
            <h1>Google play</h1>
          </Link>
          <Link
            to={"https://www.apple.com/app-store/"}
            className="btn py-6 px-5"
          >
            <img className="h-[30px] w-[30px]" src={appStore} alt="" />
            <h1>App Store</h1>
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div className="flex justify-center items-center mt-8">
        <img src={hero} alt="" />
      </div>

      {/* Home Footer */}
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] w-full py-10 md:py-[80px] space-y-5 md:space-y-15">
        <h1 className="text-center text-xl md:text-5xl text-white font-bold">
          Trusted by Millions, Built for You
        </h1>
        <div className="text-white flex justify-around md:justify-center md:gap-50">
          <div className="text-center">
            <p className="text-[10px] md:text-[16px]">Total Downloads</p>
            <h1 className="md:text-[64px] font-extrabold">29.6M</h1>
            <p className="text-[10px] md:text-[16px]">
              21% more than last month
            </p>
          </div>
          <div className="text-center">
            <p className="text-[10px] md:text-[16px]">Total Reviews</p>
            <h1 className="md:text-[64px] font-extrabold">906K</h1>
            <p className="text-[10px] md:text-[16px]">
              46% more than last month
            </p>
          </div>
          <div className="text-center">
            <p className="text-[10px] md:text-[16px]">Active Apps</p>
            <h1 className="md:text-[64px] font-extrabold">132+</h1>
            <p className="text-[10px] md:text-[16px]">31 more will Launch</p>
          </div>
        </div>
      </div>
      {/* home Cards */}
      <div className="text-center my-10 px-5 md:px-0">
        <h1 className="text-[48px] font-bold">Trending Apps</h1>
        <p className="text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-12 px-3 md:p-0">
        {homeProducts.map((product, index) => (
          <AppsCard product={product} key={`product-${index}`}></AppsCard>
        ))}
      </div>
      <div className="flex items-center justify-center mt-10">
        <Link
          to={"/all-apps"}
          className="mx-auto btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white"
          onClick={() => handleToggle(2)}
        >
          Show All
          
        </Link>
      </div>
    </div>
  );
};

export default Home;
