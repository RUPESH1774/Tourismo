import React, { useEffect, useState } from "react";
import Icons from "../Common/Icons";
import { Link } from "react-router-dom";
import axios from "axios";
import Nodeatafound from "../Common/Nodatafound";
const Dashboard = () => {
  const time = new Date().getHours();

  const allday =
    time < 12 ? "good morning" : time < 18 ? "good afternoon" : "good evening";

  //all trips

  const [selected, setSelected] = useState([]);
  const [allusers, setallusers] = useState([]);
  const [totalTrips, setTotalTrips] = useState(0);
  const [countuser,setcountusers]= useState(0)
  useEffect(() => {
    const response = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/gettrips`,
        );

        setSelected(data.alltrips || []);
        console.log("all trips", data.alltrips || []);
        console.log("trip", data?.totalTrips);
        setTotalTrips(data.totalTrips || 0);
      } catch (error) {
        console.error(error);
      }
    };
    response();
  }, []);

  useEffect(() => {
    const responses = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/allusers`,
        );

        console.log(data);
        setallusers(data.alluserss || []);
        // const Date = data?.alluserss?.forEach((user) => {
        //   console.log(new Date(user.createdAt).toLocaleDateString("en-GB"));
        // });
        setcountusers( data?.totalUsers)
      } catch (error) {
        console.error(error);
      }
    };

    responses();
  }, []);
  return (
    <div className="font-roboto pb-10">
      <h1 className="ml-10 font-semibold text-xl py-5 text-secondary capitalize italic">
        Welcome {allday}, <span className="text-2xl">Admin sir </span>
      </h1>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
        {/* Card 1 */}
        <div className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition w-full">
          <p className="text-sm text-gray-500">Total Users</p>
          <h2 className="text-2xl font-semibold text-gray-800 mt-2">{countuser}</h2>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition  w-full">
          <p className="text-sm text-gray-500">Total Trips</p>
          <h2 className="text-2xl font-semibold text-gray-800 mt-2">
            {totalTrips}
          </h2>
        </div>

        {/* Card 3 */}
        {/* <div className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition">
          <p className="text-sm text-gray-500">Bookings</p>
          <h2 className="text-2xl font-semibold text-gray-800 mt-2">8</h2>
        </div> */}
      </section>
      <aside>
        {/* <Link to="/admin/newtrip">
          <div className="group relative flex justify-center py-16  items-center text-zinc-600 text-lg font-bold">
            
            <div
              className="absolute  opacity-0 group-hover:opacity-100 
                  translate-y-[-170%] group-hover:translate-y-[-130%] 
                  transition-all duration-300 delay-100"
            >
              <div className="relative bg-white border-2 shadow-slate-300 text-primary text-sm px-3 py-2 rounded-md shadow-md whitespace-nowrap">
                Add Trip
              
                <div className="absolute bottom-[-6px] right-4 w-3 h-3 bg-white/80 rotate-45 shadow-md"></div>
              </div>
            </div>

        
            <div
              className="shadow-md flex items-center gap-0 group-hover:gap-2 
                  bg-gradient-to-br from-primary to-primary/50 
                  p-4 rounded-full cursor-pointer transition-all duration-300"
            >
              <Icons.Location className="text-buttontext" />

              <span className="text-buttontext text-[0px] group-hover:text-base transition-all duration-300">
                Add New journey
              </span>
            </div>
          </div>
        </Link> */}
        <section className="py-5  min-h-screen">
          <div className="grid grid-cols-1  gap-6">
            <div className="bg-slate-50 text-secondary rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-lg font-semibold text-gray-800">
                  All New Users
                </h2>
                <Link to={"/admin/alluser"}>
                  <button className="text-sm text-blue-600 hover:underline">
                    View All
                  </button>
                </Link>
              </div>

              <div className="overflow-x-auto p-5">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100 text-gray-600">
                    <tr>
                      <th className="px-4 py-3 text-left">Name</th>
                      <th className="px-4 py-3 text-left">Email</th>
                      <th className="px-4 py-3 text-left">Register Date</th>
                      <th className="px-4 py-3 text-left">Trip</th>
                    </tr>
                  </thead>

                  <tbody>
                    {allusers.map((user, i) => (
                      <tr
                        key={i}
                        className="border-t hover:bg-secondary/30 hover:text-primary transition"
                      >
                        <td className="px-4 py-3 font-medium">{user.name}</td>
                        <td className="px-4 py-3 ">{user.email}</td>
                        <td className="px-4 py-3 ">
                          {" "}
                          {new Date(user.createdAt).toLocaleDateString("en-GB")}
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                            {user.location || "No Trip"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-lg font-semibold text-gray-800">
                  All New Trips
                </h2>
                <Link to={"/admin/alltrip"}>
                  <button className="text-sm text-blue-600 hover:underline">
                    View All
                  </button>
                </Link>
              </div>
              <div className="overflow-x-auto p-5">
                {selected?.length === 0 ? (
                  <div className="text-center py-10">
                    <Nodeatafound message="No Trip are Created" />
                  </div>
                ) : (
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100 text-gray-600">
                      <tr>
                        <th className="px-4 py-3 text-left">Trip Name</th>
                        <th className="px-4 py-3 text-left">Location</th>
                        <th className="px-4 py-3 text-left">Duration</th>
                        <th className="px-4 py-3 text-left">Price</th>
                      </tr>
                    </thead>

                    <tbody>
                      {selected?.map((trip) => (
                        <tr
                          key={trip._id}
                          className="border-t hover:bg-gray-50 transition"
                        >
                          <td className="px-4 py-3 font-medium text-gray-800">
                            {trip.tripname}
                          </td>

                          <td className="px-4 py-3 text-gray-600">
                            {trip.location}
                          </td>

                          <td className="px-4 py-3 text-gray-600">
                            {trip.days} Days / {trip.nights} Nights
                          </td>

                          <td className="px-4 py-3 font-semibold text-green-600">
                            ₹{trip.price}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
};

export default Dashboard;

{
  /* <div className="bg-lime-200 flex items-center gap-1 p-2 rounded-md">
              <svg
                fill="none"
                viewBox="0 0 24 24"
                height="20px"
                width="20px"
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-zinc-600"
              >
                <circle strokeLinejoin="round" r={9} cy={12} cx={12} />
                <path
                  strokeLinejoin="round"
                  d="M12 3C12 3 8.5 6 8.5 12C8.5 18 12 21 12 21"
                />
                <path
                  strokeLinejoin="round"
                  d="M12 3C12 3 15.5 6 15.5 12C15.5 18 12 21 12 21"
                />
                <path strokeLinejoin="round" d="M3 12H21" />
                <path strokeLinejoin="round" d="M19.5 7.5H4.5" />
                <g filter="url(#filter0_d_15_556)">
                  <path strokeLinejoin="round" d="M19.5 16.5H4.5" />
                </g>
                <defs>
                  <filter
                    colorInterpolationFilters="sRGB"
                    filterUnits="userSpaceOnUse"
                    height={3}
                    width={17}
                    y={16}
                    x="3.5"
                    id="filter0_d_15_556"
                  >
                    <feFlood result="BackgroundImageFix" floodOpacity={0} />
                    <feColorMatrix
                      result="hardAlpha"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      type="matrix"
                      in="SourceAlpha"
                    />
                    <feOffset dy={1} />
                    <feGaussianBlur stdDeviation="0.5" />
                    <feColorMatrix
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
                      type="matrix"
                    />
                    <feBlend
                      result="effect1_dropShadow_15_556"
                      in2="BackgroundImageFix"
                      mode="normal"
                    />
                    <feBlend
                      result="shape"
                      in2="effect1_dropShadow_15_556"
                      in="SourceGraphic"
                      mode="normal"
                    />
                  </filter>
                </defs>
              </svg>
              <span></span>
            </div> */
}
