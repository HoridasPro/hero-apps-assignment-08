import React from "react";
import useHooks from "../Hooks/useHooks";
import Cart from "../cart/cart";
const MainCarts = () => {
  const [apps] = useHooks();
  return (
    <>
      <div className="mt-7">
        <h1 className="text-[45px] font-bold text-[#001931] text-center">
          Trending Apps
        </h1>
        <p className="text-[20px] font-normal text-[#627382] text-center">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="max-w-6xl grid grid-cols-4 gap-5 mx-auto my-10">
        {apps.slice(0, 8).map((cart) => (
          <Cart key={cart.id} cart={cart}></Cart>
        ))}
      </div>
    </>
  );
};

export default MainCarts;
