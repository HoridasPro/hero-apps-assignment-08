import React from "react";
import { Link } from "react-router";
const ShowButton = () => {
  return (
    <>
      <Link to={`/apps`}>
        <button className="flex mx-auto rounded-lg text-white btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] ">
          Show All
        </button>
      </Link>
    </>
  );
};

export default ShowButton;
