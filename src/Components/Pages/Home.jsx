import React from "react";
import Banner from "../Bannder/Banner";
import MainCarts from "../MainCarts/MainCarts";
import ShowButton from "../ShowButton/ShowButton";
import ErrorPage from "../ErrorPage/ErrorPage";
const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <MainCarts></MainCarts>
      <ShowButton></ShowButton>
    </div>
  );
};

export default Home;
