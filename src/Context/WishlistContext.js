import React, { createContext, useState } from "react";

export const WishlistContext = createContext();

const WishlistContextProvider = (props) => {

  const [wishlistItems, setWishlistItems] = useState([]);

  const addToWishlist = (item) => {
    setWishlistItems((prev) => [...prev, item]);
  };

  const removeFromWishlist = (id) => {
    setWishlistItems((prev) => prev.filter(item => item.id !== id));
  };

  const contextValue = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist
  };

  return (
    <WishlistContext.Provider value={contextValue}>
      {props.children}
    </WishlistContext.Provider>
  );
};

export default WishlistContextProvider;