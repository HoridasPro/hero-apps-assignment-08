import React from "react";
import StoreImg from "../../assets/fi_16076057.png";
import StImg from "../../assets/google.png";
import mobileIgm from "../../assets/hero.png";
const Banner = () => {
  return (
    <>
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="mt-5 text-[65px] font-bold leading-[75px]">
          We Build <br />{" "}
          <span className=" bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            Productive
          </span>{" "}
          Apps
        </h1>
        <p className="font-normal my-3">
          AtHERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br /> Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>
        <div className="flex mx-auto justify-center mt-5 mb-10">
          <div className="flex mr-5 border-2 border-gray-200 items-center justify-between py-1 px-2 rounded-sm">
            <img className="w-6 h-6" src={StoreImg} alt="" />
            <span className="ml-2">Google Play</span>
          </div>
          <div className="flex mr-5 border-2 border-gray-200 items-center justify-between py-1 px-2 rounded-sm">
            <img className="w-6 h-6" src={StImg} alt="" />
            <span className="ml-2">App Store</span>
          </div>
        </div>
        <img className="w-xl flex mx-auto" src={mobileIgm} alt="" />
      </div>
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-center text-white py-10">
        <h1 className=" font-bold text-[48px] ">
          Trusted by Millions, Built for You
        </h1>
        <div className="flex justify-evenly my-3">
          <div className="leading-[50px]">
            <p className="text-white text-[13px]">Total Downloads</p>
            <h1 className="font-[800] text-[64px]">29.6M</h1>
            <p className="text-white text-[13px]">21% more than last month</p>
          </div>
          <div className="leading-[50px]">
            <p className="text-white text-[13px]">Total Reviews</p>
            <h1 className="font-[800] text-[64px]">906K</h1>
            <p className="text-white text-[13px]">46% more than last month</p>
          </div>
          <div className="leading-[50px]">
            <p className="text-white text-[13px]">Active Apps</p>
            <h1 className="font-[800] text-[64px]">132+</h1>
            <p className="text-white text-[13px]">31 more will Launch</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
