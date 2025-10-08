import React from "react";
import useHooks from "../Hooks/useHooks";
import AllCart from "../AllCart/AllCart";

const AllCarts = () => {
  const [apps] = useHooks();
  console.log(apps);
  return (
    <div className="max-w-6xl grid grid-cols-4 gap-5 mx-auto my-10">
      {apps.map((allCart) => (
        <AllCart key={allCart.id} allCart={allCart}></AllCart>
      ))}
    </div>
  );
};

export default AllCarts;
