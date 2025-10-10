// import React, { useEffect, useState } from "react";
import Banner from "../Bannder/Banner";
import MainCarts from "../MainCarts/MainCarts";
import ShowButton from "../ShowButton/ShowButton";
import loadingImg from "../../assets/logo.png";
 
 
import useHooks from "../Hooks/useHooks";
const Home = () => {
  const [, loading] = useHooks();
  if (loading) {
    return (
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
    );
  }

  return (
    <>
      <div>
        <Banner></Banner>
        <MainCarts></MainCarts>
        <ShowButton></ShowButton>
      </div>
    </>
  );
};

export default Home;
