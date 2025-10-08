import React from "react";
import CartDetails from "../Pages/CartDetails/CartDetails";
import useHooks from "../Hooks/useHooks";

const AppDetails = () => {
  const [apps] = useHooks();
  console.log(apps);
  return (
    <div>
      <h1>Hello I am app details</h1>
      <CartDetails></CartDetails>
    </div>
  );
};

export default AppDetails;
