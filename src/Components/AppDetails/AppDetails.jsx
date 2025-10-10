import React from "react";
import CartDetails from "../Pages/CartDetails/CartDetails";
import useHooks from "../Hooks/useHooks";
const AppDetails = () => {
  const [apps] = useHooks();
  console.log(apps);
  return (
    <div>
      <CartDetails></CartDetails>
    </div>
  );
};

export default AppDetails;
