import React from "react";
import { IoSearch } from "react-icons/io5";
import AllCarts from "../../AllCarts/AllCarts";
const Apps = () => {
  return (
    <>
      <div className="text-center mt-5 mb-7 max-w-6xl mx-auto">
        <h1 className="text-[45px] font-bold text-[#001931]">
          Our All Applications
        </h1>
        <p className="text-[18px] font-normal text-[#627382]">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
        <div className="flex justify-between mt-5">
          <h3 className="text-[#001931] text-[22px] font-semibold">
            (132) Apps Found
          </h3>
          <div className="relative">
            <IoSearch className="absolute left-[12px]  translate-y-9/10 text-gray-500" />

            <input
              className=" pl-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F62F2]"
              type="text"
              placeholder="Search"
            />
          </div>
        </div>
      </div>
      <AllCarts></AllCarts>
    </>
  );
};

export default Apps;
