import React from "react";
import errorPage from "../../assets/error-404.png";

const ErrorPage = () => {
  return (
    <div>
      <figure className="flex justify-center mt-20">
        <img className="w-[300px]" src={errorPage} alt="" />
      </figure>
      <div className="text-center mb-5">
        <h1 className="text-[45px] font-semibold text-[#001931">
          Oops, page not found!
        </h1>
        <p className="text-[18px] font-normal text-[#627382]">
          The page you are looking for is not available.
        </p>
      </div>
      <button className="flex mx-auto rounded-lg text-white btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
        Go Back!
      </button>
    </div>
  );
};

export default ErrorPage;
