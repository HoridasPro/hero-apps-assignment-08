import React from "react";
import useHooks from "../Hooks/useHooks";
import Cart from "../cart/cart";

const MainCarts = () => {
  const [apps] = useHooks();
  return (
    <div>
      {apps.map((cart) => (
        <Cart key={cart.id} cart={cart}></Cart>
      ))}
    </div>
  );
};

export default MainCarts;
