import React from "react";
import Icons from "../Common/Icons";

const Booking = ({ onclose, handlePayment,amount  }) => {
  return (
    <div>
      {/* <div className="fixed inset-0 bg-black/90 z-40 flex items-center justify-center"> */}
      <div className="fixed inset-0 bg-black/70 z-20 flex justify-center items-center">
        <div className="relative bg-white/20 backdrop-blur-md p-6 rounded-lg shadow-md w-full max-w-md text-secondary">
          <h2 className="font-bold text-buttontext text-2xl">
            All Details Are Confirmed
          </h2>

          <p className="text-gray-200 font-normal text-base mt-2">
            Check properly all details before proceeding.
          </p>

          <div className="w-full  mt-6 space-y-6">
            <button
              onClick={onclose}
              className="flex-1 w-full flex items-center justify-center gap-2 border  py-2 rounded-md shadow-lg shadow-black/30 hover:bg-white/20 transition"
            >
              <Icons.leftarrow className="text-white/70" />
              <span className="text-white/70">Back</span>
            </button>

            <button
              onClick={handlePayment}
              className=" w-full flex-1 bg-primary text-white rounded-md px-5 py-3 shadow-lg shadow-black hover:opacity-90 transition"
            >
              Go to Payment Pay  amount  ₹{amount}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
