import React from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";


const InstallationApp = ({ installationApp, RemoveUnstall }) => {
  const { image, size, id, downloads, ratingAvg } = installationApp;
  const handleRemove = () => {
    RemoveUnstall(id);
   
  };
  return (
    <div className="max-w-6xl mx-auto mt-5 bg-white">
      <div className="flex justify-between shadow-xl p-3 rounded-xl">
        <div className="flex items-center">
          <figure className="bg-gray-300  w-[100px]  rounded-2xl p-2 flex justify-center items-center">
            <img className="w-[100px] object-cover" src={image} alt="" />
          </figure>
          <div className="ml-6">
            <h1 className="text-[20px] font-medium text-[#001931]">
              Forest: Focus for Productivity
            </h1>
            <div>
              <p className="flex items-center">
                <span className="mr-1 text-[#00d390]">
                  <MdOutlineFileDownload />
                </span>
                <span className="mr-3 text-[#00d390] font-bold">
                  {downloads}
                </span>
                <span className="mr-1 text-[#ff8811]">
                  <FaStar />
                </span>
                <span className="mr-3 text-[#ff8811] font-bold">
                  {ratingAvg}
                </span>
                <span className="mr-2 font-semibold text-[#627382]">
                  {size} mb
                </span>
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={handleRemove}
          className="rounded-lg text-white btn text-[18px] font-semibold bg-[#00d390] mt-5"
        >
          Uninstall
        </button>
      </div>
  
    </div>
  );
};

export default InstallationApp;

