import React from "react";
import { useParams } from "react-router";
import useHooks from "../../Hooks/useHooks";
const CartDetails = () => {
  const { id } = useParams();
  const CartId = parseInt(id);
  console.log(CartId);
  const [apps] = useHooks();
  const singCart = apps.find((singleCart) => singleCart.id === CartId);
  if (!singCart) {
    return <h1>Loading.....</h1>;
  }
  const { image } = singCart;
  return (
    <>
      <div className="flex max-w-6xl mx-auto">
        <figure className="bg-gray-300 h-[200px] rounded-2xl p-2">
          <img className="w-[300px] object-cover" src={image} alt="" />
        </figure>
        <div className="border-b border-b-gray-400">
          <h2 className="text-[30px] text-[#001931] font-bold">
            SmPlan:ToDo List with Reminder
          </h2>
          <p className="text-[20px] font-bold">
            Developed by{" "}
            <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              productive.io
            </span>
          </p>

          <div className="flex justify-evenly my-3">
            <div className="leading-[50px]">
              <p className="text-white text-[13px]">Total Downloads</p>
              <h1 className="font-[800] text-[64px]">29.6M</h1>
              <p className="text-white text-[13px]">21% more than last month</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartDetails;
