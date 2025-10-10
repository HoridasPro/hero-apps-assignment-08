import React from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";
const Cart = ({ cart }) => {
  const { image, title, downloads, ratingAvg, id } = cart;
  return (
    <>
      <Link to={`/cartDetails/${id}`}>
        <div className="card shadow-2xl md:p-6 p-6 rounded-2xl h-[350px] bg-white">
          <figure className="bg-gray-300 h-[200px] rounded-2xl p-2">
            <img
              className="md:w-[300px] w-[200px] object-cover"
              src={image}
              alt=""
            />
          </figure>
          <h2 className="font-normal pt-3"> {title}</h2>
          <div className="flex justify-between mt-3">
            <div className="flex items-center bg-[#f1f5e8] py-1 px-3 rounded-sm text-[#00d390]">
              <MdOutlineFileDownload />
              <span className="ml-2 font-medium">{downloads}</span>
            </div>
            <div className="flex items-center bg-[#fff0e1] py-1 px-3 rounded-sm text-[#ff8811]">
              <FaStar />
              <span className="ml-2 font-medium">{ratingAvg}</span>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
};
export default Cart;
