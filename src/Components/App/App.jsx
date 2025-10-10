import React, { useEffect, useState } from "react";
import AllCarts from "../AllCarts/AllCarts";
import { IoSearch } from "react-icons/io5";
import useHooks from "../Hooks/useHooks";
const App = () => {
  // const [apps] = useHooks;
  // const [search, setSearch] = useState("");
  // const [searchApp, setSearchApp] = useState([]);
  // const [searchloading, setsearchLoading] = useState(false);
  // const term = search.trim().toLowerCase();

  // useEffect(() => {
  //   setsearchLoading(true);
  //   const timer = setTimeout(() => {
  //     if (term) {
  //       const filter = apps.filter((app) =>
  //         app.title.toLowerCase().includes(term)
  //       );
  //       setSearchApp(filter);
  //     } else {
  //       setSearchApp(apps);
  //     }
  //     setsearchLoading(false);
  //   }, 300);
  //   return () => clearTimeout(timer);
  // }, [term, apps]);

  return (
    <div>
      <h1>helloo i am app</h1>
      <div className="text-center mt-5 mb-7 max-w-6xl mx-auto md:px-0 px-3">
        <h1 className="text-[45px] font-bold text-[#001931] leading-[55px]">
          Our All Applications
        </h1>
        <p className="text-[18px] font-normal text-[#627382]">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
        <div className="flex md:justify-between flex-col md:flex-row mt-5 ">
          <h3 className="text-[#001931] text-[22px] font-semibold">
            (20) Apps Found
          </h3>
          <div className="relative">
            <IoSearch className="absolute md:left-[12px] left-[100px]  md:translate-y-9/10 translate-y-12/9 text-gray-500" />

            <input
              className=" mt-2 md:mt-0  pl-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9F62F2]"
              type="text"
              placeholder="Search"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
