import React from "react";
import Icons from "../Common/icons";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import Nodatafound from "../Common/Nodatafound";
import Loading from "../Common/Loading";
import { useCallback } from "react";
const Showallmember = ({ onclose, tripid }) => {
  const [loading, setloading] = useState(false);
  const [storemember, setStoremember] = useState([]);
  // const userid = localStorage.getItem('userid')
  const token = localStorage.getItem("token");
  const getallmemberss = useCallback(async () => {
    setloading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/user/getallmeber`,
        {
          params: { tripid },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!Array.isArray(response.data?.getmember)) {
        throw new Error("Unexpected response while loading members");
      }

      setStoremember(response.data.getmember);
    } catch (error) {
      console.error("Unable to load members:", error);
      toast.error(
        error?.response?.data?.message || "Unable to load members",
      );
    } finally {
      setloading(false);
    }
  }, [tripid, token]);

  useEffect(() => {
    getallmemberss();
  }, [getallmemberss]);

  const Deletess = async (memberId) => {
    try {
      const deletedd = await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/user/deletemember/${memberId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      toast.success(deletedd.data.message || "Member deleted Successfully");
      getallmemberss();
    } catch (error) {
      console.error("Unable to delete member:", error);
      toast.error(error?.response?.data?.message || "Unable to delete member");
    }
  };

  return (
    <div>
      <div className="fixed top-0 left-0 w-full h-full z-50  flex items-center justify-center pointer-events-none bg-black bg-opacity-25  font-roboto">
        <main className="bg-primary/70 relative pointer-events-auto rounded-2xl shadow-xl w-full max-w-4xl max-h-[120vh] p-6 sm:p-8 mx-4 sm:mx-0 overflow-y-auto">
          <button onClick={onclose} className="flex justify-end text-end">
            <Icons.Close className="font-medium text-2xl text-buttontext" />
          </button>
          <h2 className="text-center font-semibold text-2xl text-secondary/70 px-2 py-3">
            {" "}
            All Members
          </h2>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-md">
            {loading ? (
              <Loading />
            ) : storemember.length === 0 ? (
              <Nodatafound message={"No Member are Added"} />
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left">Name</th>
                    <th className="px-4 py-3 text-left">Email</th>
                    <th className="px-4 py-3 text-center">Age</th>
                    <th className="px-4 py-3 text-center">Phone</th>
                    <th className="px-4 py-3 text-center">ID Proof</th>
                    <th className="px-4 py-3 text-center">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {storemember.map((people) => (
                    <tr
                      key={people._id}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-4 font-medium text-gray-900">
                        {people.name}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {people.email}
                      </td>

                      <td className="px-4 py-4 text-center">{people.Age}</td>

                      <td className="px-4 py-4 text-center">
                        {people.phonenumber}
                      </td>

                      <td className="px-4 py-4 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                            {people.identity}
                          </span>

                          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                            {people.identityNumber}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-4 text-center">
                        <button
                          type="button"
                          onClick={() => Deletess(people._id)}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        >
                          <Icons.Delete className="text-lg" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <button onClick={onclose} className="flex-1 rounded-lg bg-buttontext px-4 py-3 text-lg shadow-md transition hover:bg-slate-200">
             Add Member
            </button>

            <Link
              to={`/alldetail/${storemember?.[0]?.userid}/${storemember?.[0]?.tripid}`}
              className="flex-1"
            >
              <button className="w-full rounded-lg bg-buttontext px-4 py-3 text-lg shadow-md transition hover:bg-slate-200">
                Confirm Members
              </button>
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Showallmember;
