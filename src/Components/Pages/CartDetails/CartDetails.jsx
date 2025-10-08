import React from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { useParams } from "react-router";
import useHooks from "../../Hooks/useHooks";
import likeImg from '../../../assets/like.png'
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
      <div className="flex max-w-6xl mx-auto mt-5 border-b border-b-gray-400">
        <figure className="bg-gray-300 h-[200px] rounded-2xl p-2">
          <img className="w-[300px] object-cover" src={image} alt="" />
        </figure>
        <div className="b ml-10 w-full mb-5">
          <div className="border-b border-b-gray-400 ">
            <h2 className="text-[30px] text-[#001931] font-bold">
              SmPlan:ToDo List with Reminder
            </h2>
            <p className="text-[20px] font-bold mb-5">
              Developed by{" "}
              <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                productive.io
              </span>
            </p>
          </div>

          <div className="flex mt-5 text-start mx-auto">
            <div className="leading-[40px] mr-20">
              <span className="  items-center bg-[#f1f5e8] rounded-sm text-[#00d390]">
                <MdOutlineFileDownload />
              </span>
              <p className="font-normal">Downloads</p>
              <h1 className="font-[800] text-[40px]">8M</h1>
            </div>
            <div className="leading-[40px]  mr-20">
              <span className="  items-center bg-[#f1f5e8] rounded-sm text-[#ff8811]">
                  <FaStar />
              </span>
              <p className="font-normal">Downloads</p>
              <h1 className="font-[800] text-[40px]">8M</h1>
            </div>
            <div className="leading-[40px]  mr-20">
              <span className="  items-center bg-[#f1f5e8] rounded-sm text-[#00d390]">
                <img className="w-[16px]" src={likeImg} alt="" />
              </span>
              <p className="font-normal">Downloads</p>
              <h1 className="font-[800] text-[40px]">8M</h1>
            </div>
          </div>
           <button className="rounded-lg text-white btn text-[18px] font-semibold bg-[#00d390] mt-5">
          Install Now (291 MB)
        </button>
        </div>
      </div>
    </>
  );
};

export default CartDetails;
