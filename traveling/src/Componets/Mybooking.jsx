import { useEffect, useState } from "react";
import { Plane, MapPin, Icon } from "lucide-react";
import { IoMdTime } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import temp from "../assets/image.webp";
import { Link } from "react-router-dom";
import axios from "axios";
import Nodatafound from "../Common/Nodatafound";
import Icons from "../Common/Icons";
import Loading from "../Common/Loading";
import { useRef } from "react";
import FavoriteButton from "../Common/FavoriteButton";
const Mybooking = ({ onChange }) => {
  const [selected, setSelected] = useState("national");
  const [loading, setloading] = useState();
  const [options, setOptions] = useState(null);

  const menuRef = useRef(null);
  const admin = localStorage.getItem("adminId");
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOptions(null);
      }
    };

    document.addEventListener("mousedown", handleClick);

    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, []);
  const handleSelect = (type) => {
    setSelected(type);
    onChange && onChange(type);
  };

  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const response = async () => {
      try {
        setloading(true);
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/gettrips?tripType=${selected}`,
        );

        setTrips(data.alltrips);
        // console.log(data);
      } catch (error) {
        console.error(error);
      } finally {
        setloading(false);
      }
    };
    response();
  }, [selected]);
  const tripColors = {
    Solo: "bg-blue-100 text-blue-700",
    Family: "bg-green-100 text-green-700",
    Trekking: "bg-orange-100 text-orange-700",
    Honeymoon: "bg-pink-100 text-pink-700",
    Nature: "bg-emerald-100 text-emerald-700",
  };
  return (
    <div className="font-roboto min-h-screen pt-20 bg-slate-600/50">
      <h2 className="text-center text-4xl font-extrabold bg-gradient-to-r from-background via-slate-100 to-slate-50 bg-clip-text text-transparent py-10">
        Select Your Perfect Trip ✈️
      </h2>

      <div className="flex justify-center ">
        <div className="relative flex bg-white rounded-full p-1 w-[300px] shadow-inner">
          {/* Sliding Background */}
          <div
            className={`absolute top-1 left-1 h-[calc(100%-8px)] w-1/2 bg-primary rounded-full shadow-md transition-all duration-300
          ${selected === "international" ? "translate-x-full" : ""}`}
          ></div>

          <button
            onClick={() => handleSelect("national")}
            className={`relative z-10 flex items-center justify-center gap-2 w-1/2 py-2 text-sm md:text-base transition-all
          ${
            selected === "national"
              ? "text-white font-semibold rounded-full"
              : "text-secondary/50"
          }`}
          >
            <MapPin size={18} />
            National
          </button>

          <button
            onClick={() => handleSelect("international")}
            className={`relative z-10 flex items-center justify-center gap-2 w-1/2 py-2 text-sm md:text-base transition-all
          ${
            selected === "international"
              ? "text-white font-semibold rounded-full"
              : "text-secondary/50"
          }`}
          >
            <Plane size={18} />
            International
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-7 justify-center py-10">
        {loading ? (
          <Loading />
        ) : trips?.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            <Nodatafound
              message={"No trips available. Please check back later."}
            />
          </div>
        ) : (
          trips?.map((trip, index) => {
            return (
              <div
                key={index}
                className="bg-white w-[300px] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 delay-100 hover:scale-110 cursor-pointer"
              >
                {/* Image */}
                <div className="relative">
                  <img
                    src={trip?.images?.[0] || temp}
                    alt="trip"
                    className="w-full h-44 object-cover"
                  />

                  <FavoriteButton tripId={trip?._id} />
                  {/* Price Badge */}
                  <div className="absolute top-3 right-0 bg-primary text-buttontext px-3 py-1 rounded-full text-sm">
                    ₹{trip?.price}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 ">
                  <div className="flex justify-between">
                    <div>
                      <h5 className="text-lg font-semibold flex items-center gap-2">
                        <FaLocationDot className="text-red-500" />
                        {trip?.location}
                      </h5>

                      {/* Description (2 lines) */}
                      <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                        {trip?.tripname}
                      </p>
                    </div>
                    {admin && (
                      <aside
                        className="relative"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={(e) => {
                            e.stopPropagation();

                            setOptions(options === trip._id ? null : trip._id);
                          }}
                          className="p-2 rounded-full bg-gray-100"
                        >
                          <Icons.options size={22} />
                        </button>
                      </aside>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {trip?.triptypes?.map((type) => (
                      <span
                        key={type}
                        className={`text-sm px-3 py-1 rounded-full ${tripColors[type]}`}
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                  {/* Duration + Days */}
                  <div className="flex justify-between items-center mt-3 text-sm text-gray-500">
                    <div>
                      {trip?.nights} days - {trip?.nights} nights
                    </div>

                    <div className="flex items-center gap-1">
                      {" "}
                      <IoMdTime /> {trip?.days} Days
                    </div>
                  </div>

                  {/* Button */}
                  {/* <Link to={`/viewd/${trip._id}`}> */}
                  <Link to={`/viewd/${trip._id}`}>
                    {/* {console.log(trip._id)} */}
                    <button className="w-full mt-4 bg-primary text-buttontext py-2 rounded-lg hover:bg-primary/70 hover:text-secondary transition-all duration-200 delay-75">
                      View Details
                      <Icons.Right className="inline-block ml-1" />
                    </button>
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Mybooking;
