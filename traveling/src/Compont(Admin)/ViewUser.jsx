import React, { useEffect, useState } from "react";
import users from "../assets/Account/profile.png";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../Common/Loading";
import { toast } from "react-toastify";
import Icons from "../Common/Icons";

const ViewUser = () => {
  const token = localStorage.getItem("token");
  const { id } = useParams();

  // console.log(id);
  const [user, setallusers] = useState({});
  const [members, setmembers] = useState([]);

  const Navi = useNavigate();

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/user/getallmember`,
          {
            params: { userid: id },
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setmembers(data.members || []);
      } catch (error) {
        console.log(error);
      }
    };

    if (id) {
      fetchMembers();
    }
  }, [id]);

  useEffect(() => {
    const response = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/allusers?userid=${id}`,
        );

        console.log(data?.user);
        setallusers(data?.user || []);
      } catch (error) {
        console.error(error);
      }
    };

    response();
  }, []);
  return (
    <div>
      <button
        onClick={() => Navi("/admin/alluser")}
        className="flex justify-center gap-2 items-center bg-slate-300 rounded-full p-2 text-primary"
      >
        <Icons.leftarrow /> <span>Back</span>
      </button>
      <section className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-6 border border-gray-100">
        <div className="">
          <div key={user._id} className="relative">
            <div className="relative">
              <img
                src={user?.img || users}
                alt="user"
                className="h-28 w-28 rounded-full object-cover border-4 border-primary/20"
              />
              <span className="absolute bottom-1 right-1 h-4 w-4 bg-green-500 border-2 border-white rounded-full"></span>
            </div>

            <div className="flex-1 w-full">
              <h2 className="text-xl font-semibold text-gray-800">
                {user?.name || ""}
              </h2>
              <p className="text-gray-500 text-sm mb-4">Travel Member</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-400">Email</p>
                  <p className="font-medium text-gray-700 break-all">
                    {user?.email || " "}
                  </p>
                </div>

                <div>
                  <p className="text-gray-400">Phone</p>
                  <p className="font-medium text-gray-700">
                    {user?.phone || ""}
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-gray-400">Address</p>
                  <p className="font-medium text-gray-700">
                    {user?.address || ""}
                  </p>
                </div>
              </div>
            </div>
            <div>
              <aside>
                <h2 className="font-roboto text-2xl font-bold text-primary text-center">
                  Member added
                </h2>
                {/* {loading ?(
                    <Loading/>
                  ):
                  } */}
              </aside>
            </div>

            <div className="flex md:flex-row py-7 gap-4 w-full md:w-auto justify-around md:justify-start">
              <div className="bg-gray-300 px-4 py-3 rounded-lg text-center w-full">
                <p className="text-sm text-gray-500">Completed</p>
                <p className="text-lg font-semibold text-secondary">5</p>
              </div>

              <div className="bg-gray-300 px-4 py-3 rounded-lg text-center w-full">
                <p className="text-sm text-gray-500">Cancelled</p>
                <p className="text-lg font-semibold text-secondary">2</p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ViewUser;
