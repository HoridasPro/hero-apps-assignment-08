import React, { useEffect, useState } from "react";
import useHooks from "../Hooks/useHooks";
import AllCart from "../AllCart/AllCart";
import loadingImg from "../../assets/logo.png";
const AllCarts = () => {
  const [apps] = useHooks();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="max-w-6xl mx-auto my-10">
      {loading ? (
        <div className="flex justify-center items-center h-[150px]">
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
          <div className="  grid md:grid-cols-4 grid-cols-1 gap-5">
            {apps.map((allCart) => (
              <AllCart key={allCart.id} allCart={allCart}></AllCart>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default AllCarts;
