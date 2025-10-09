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
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <div>
        {loading ? (
          <div className="flex justify-center items-center h-[300px]">
            <img
              src={loadingImg}
              alt="loading"
              className="w-24 h-24 animate-spin"
            />
            <h2 className="text-2xl font-semibold text-gray-600">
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
