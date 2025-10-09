import React, { useEffect, useState } from "react";
import Banner from "../Bannder/Banner";
import MainCarts from "../MainCarts/MainCarts";
import ShowButton from "../ShowButton/ShowButton";
import loadingImg from "../../assets/logo.png";
const Home = () => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <div className="max-w-6xl mx-auto my-10">
        {loading ? (
          <div className="flex justify-center items-center h-[300px]">
            <img
              src={loadingImg}
              alt="loading"
              className="w-24 h-24 animate-spin duration-300"
            />
            <h2 className="text-6xl font-semibold text-gray-600 animate-pulse">
              Loading apps...
            </h2>
          </div>
        ) : (
          <>
            <Banner></Banner>
          </>
        )}
      </div>
      <MainCarts></MainCarts>
      <ShowButton></ShowButton>
    </>
  );
};

export default Home;
