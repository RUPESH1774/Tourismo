import React, { useEffect, useState } from "react";
import Icons from "../Common/Icons";
import { Link } from "react-router-dom";
import axios from "axios";

const Alluser = () => {
  const [currentpage, setcurrentpage] = useState();
  const [Totalpage, settotalpage] = useState();

  const [allusers, setallusers] = useState([]);
  useEffect(() => {
    const response = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/allusers`,
        );

        console.log(data);
        setallusers(data.alluserss || []);
      } catch (error) {
        console.error(error);
      }
    };

    response();
  }, []);
  return (
    <div className="font-roboto">
      <div className="flex justify-between px-3">
        <h2 className="text-primary font-semibold text-3xl capitalize py-5 ">
          All User
        </h2>
        {/* <aside className="flex justify-end p-5">
          <button className="flex gap-5 items-center border-2 shadow-md shadow-slate-300 px-3 py-3 rounded-lg capitalize">
            <Icons.Sort />
            <span className="text-lg">Sort</span>
          </button>
        </aside> */}
      </div>
      <aside className="py-5">
        <div className=" mx-auto bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
          <div className="p-5 border-b">
            <h2 className="text-lg font-semibold text-gray-800">Users</h2>
          </div>
          <div className="overflow-x-auto  py-5 px-3">
            <table className="w-full whitespace-nowrap text-sm">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Register Date</th>
                  <th className="px-4 py-3 text-left">Trip</th>
                  <th className="px-4 py-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {/* {[1, 2, 3, 4, 5].map((_, i) => ( */}
                {Array.isArray(allusers) &&
                  allusers?.map((user) => (
                    <tr key={user._id} className="border-t ">
                      <td className="px-4 py-3 font-medium">{user?.name}</td>
                      <td className="px-4 py-3">{user.email}</td>
                      <td className="px-4 py-3">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Link to={`/viewuser/${user._id}`}>
                          <button className="px-5 py-3 border-primary/50 rounded-xl border-2 hover:bg-primary transition ease-linear hover:text-white/80">
                            View
                          </button>
                        </Link>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Alluser;
