import React from "react";
import correct from "../assets/correct.gif";
import { useNavigate } from "react-router-dom";
const Created = ({onclose}) => {
  const navi = useNavigate();
  return (
 <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl shadow-xl p-8 w-[90%] max-w-md text-center relative">
      
      <button
        onClick={onclose}
        className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-xl"
      >
        ✕
      </button>

      <img
        src={correct}
        alt="Success"
        className="w-20 h-20 mx-auto mb-4"
      />

      <h2 className="font-roboto text-2xl font-semibold text-primary mb-2">
        Account Created Successfully
      </h2>

      <p className="text-gray-600 mb-6">
        Your account has been created successfully.
      </p>

      <button
        onClick={()=>navi("/login")}
        className="bg-primary text-white px-6 py-2 rounded-lg hover:opacity-90"
      >
        Log in
      </button>
    </div>
  </div>
  );
};

export default Created;
