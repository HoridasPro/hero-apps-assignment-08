// import React, { useEffect, useState } from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { useParams } from "react-router";
import useHooks from "../../Hooks/useHooks";
import likeImg from "../../../assets/like.png";
import { addToBookDB, getBookData } from "../../Utility/Utility";
import { useEffect, useState } from "react";
import Rechart from "../../Rechart/Rechart";
import { SiX } from "react-icons/si";

const CartDetails = () => {
  const { id } = useParams();
  const CartId = parseInt(id);

  const [apps] = useHooks();
  const singCart = apps.find((singleCart) => singleCart.id === CartId);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    const storedBookData = getBookData();
    if (storedBookData.includes(CartId)) {
      setInstalled(true);
    }
  }, [CartId]);
  const handleInstall = () => {
    const success = addToBookDB(CartId);
    if (success) setInstalled(true);
  };

  if (!singCart) {
    return <h1>Loading.....</h1>;
  }
  const { image, downloads, ratingAvg, reviews, ratings, description,size } =
    singCart;

  return (
    <>
      <div className="flex max-w-6xl mx-auto mt-5 border-b border-b-gray-400">
        <figure className="bg-gray-300 h-[250px] rounded-2xl p-2 flex justify-center items-center">
          <img className="w-[300px] object-cover" src={image} alt="" />
        </figure>
        <div className="b ml-10 w-full mb-5">
          <div className="border-b border-b-gray-400 ">
            <h2 className="text-[30px] text-[#001931] font-bold">
              SmPlan:ToDo List with Reminder
            </h2>
            <p className="text-[20px] font-bold mb-5">
              Developed by
              <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent ml-2">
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
              <h1 className="font-[800] text-[40px]">{downloads}</h1>
            </div>
            <div className="leading-[40px]  mr-20">
              <span className="  items-center bg-[#f1f5e8] rounded-sm text-[#ff8811]">
                <FaStar />
              </span>
              <p className="font-normal">Average Ratings</p>
              <h1 className="font-[800] text-[40px]">{ratingAvg}</h1>
            </div>
            <div className="leading-[40px]  mr-20">
              <span className="  items-center bg-[#f1f5e8] rounded-sm text-[#00d390]">
                <img className="w-[16px]" src={likeImg} alt="" />
              </span>
              <p className="font-normal">Total Reviews</p>
              <h1 className="font-[800] text-[40px]">{reviews}</h1>
            </div>
          </div>
          <button
            disabled={installed}
            onClick={handleInstall}
            className="rounded-lg text-white btn text-[18px] font-semibold bg-[#00d390] mt-5"
          >
            {installed ? "Installed" : `Install Now${size}MB`}
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        <Rechart ratings={ratings}></Rechart>
      </div>
      <div className="max-w-6xl mx-auto mt-10">
        <h2 className="text-[22px] font-semibold text-[#001931]">Description</h2>
        <p className="text-[18px] font-normal text-[#627382]">{description}</p>
      </div>
    </>
  );
};

export default CartDetails;
