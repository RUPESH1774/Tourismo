import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { FavoritesProvider } from "../Common/FavoritesContext";

const Userlayout = ({ children }) => {
  return (
    <FavoritesProvider>
      <div>
        <Navbar />
        <div>{children}</div>
        <Footer />
      </div>
    </FavoritesProvider>
  );
};

export default Userlayout;