import React from "react";
import StoreImg from "../../assets/fi_16076057.png";
import StImg from "../../assets/google.png";
import mobileIgm from "../../assets/hero.png";
const Banner = () => {
  return (
    <>
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="mt-5 md:text-[65px] text-[50px] font-bold md:leading-[75px] leading-[60px]">
          We Build <br />
          <span className=" bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            Productive
          </span>
          Apps
        </h1>
        <p className="font-normal my-3 p-2 md:p-0">
          AtHERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br /> Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>
        <div className="flex mx-auto justify-center mt-5 mb-10">
          <div
            onClick={() =>
              window.open("https://play.google.com/store/games?hl=en&pli=1")
            }
            className="flex mr-5 border-2 border-gray-200 items-center justify-between py-1 px-2 rounded-sm cursor-pointer"
          >
            <img className="w-6 h-6" src={StoreImg} alt="" />
            <span className="ml-2">Google Play</span>
          </div>
          <div
            onClick={() => window.open("https://www.apple.com/store")}
            className="flex mr-5 border-2 border-gray-200 items-center justify-between py-1 px-2 rounded-sm cursor-pointer"
          >
            <img className="w-6 h-6" src={StImg} alt="" />
            <span className="ml-2">App Store</span>
          </div>
        </div>
        <img className="w-xl flex mx-auto" src={mobileIgm} alt="" />
      </div>
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-center text-white py-10">
        <h1 className=" font-bold text-[48px] leading-[55px] md:leading-[65px]">
          Trusted by Millions, Built for You
        </h1>
        <div className="flex justify-evenly my-3">
          <div className="md:leading-[50px] leading-[40px]">
            <p className="text-white text-[10px] md:text-[13px]">
              Total Downloads
            </p>
            <h1 className="font-[800] md:text-[64px] text-[40px]">29.6M</h1>
            <p className="text-white text-[10px]  md:text-[13px]">
              21% more than last month
            </p>
          </div>
          <div className="md:leading-[50px] leading-[40px]">
            <p className="text-white text-[10px]  md:text-[13px]">
              Total Reviews
            </p>
            <h1 className="font-[800]  md:text-[64px] text-[40px]">906K</h1>
            <p className="text-white text-[10px]  md:text-[13px]">
              46% more than last month
            </p>
          </div>
          <div className="md:leading-[50px] leading-[40px]">
            <p className="text-white text-[10px]  md:text-[13px]">
              Active Apps
            </p>
            <h1 className="font-[800]  md:text-[64px] text-[40px]">132+</h1>
            <p className="text-white text-[10px]  md:text-[13px]">
              31 more will Launch
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
