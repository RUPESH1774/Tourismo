import React from "react";
import Nodata from "../Common/Nodatafound.svg";
const Nodatafound = ({ message }) => {
  return (
    <div className="text-center py-10">
      <img className="h-36 mx-auto" src={Nodata} alt="No Data" />

      <h2 className="text-2xl font-semibold font-roboto text-secondary mt-4">
        {message}
      </h2>
    </div>
  );
};

export default Nodatafound;
