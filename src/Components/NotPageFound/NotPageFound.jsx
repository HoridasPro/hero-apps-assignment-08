import React from "react";
import notFoundPageImg from '../../assets/App-Error.png'

const NotPageFound = () => {
  return  <div>
        <figure className="flex justify-center mt-20">
          <img className="w-[300px]" src={notFoundPageImg} alt="" />
        </figure>
        <div className="text-center mb-5">
          <h1 className="text-[45px] font-semibold text-[#001931">
            OPPS!! APP NOT FOUND{" "}
          </h1>
          <p className="text-[18px] font-normal text-[#627382]">
           The App you are requesting is not found on our system.  please try another apps
          </p>
        </div>
        <button className="flex mx-auto rounded-lg text-white btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
          Go Back!
        </button>
      </div>
};
export default NotPageFound;
