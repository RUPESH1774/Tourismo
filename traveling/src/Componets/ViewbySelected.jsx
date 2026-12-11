import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdTime } from "react-icons/io";
import temp from "../assets/image.webp";
import Icons from "../Common/Icons";
import Loading from "../Common/Loading";
import Nodatafound from "../Common/Nodatafound";
import FavoriteButton from "../Common/FavoriteButton";

const tripColors = {
  family: "bg-green-100 text-green-700",
  solo: "bg-blue-100 text-blue-700",
  friends: "bg-purple-100 text-purple-700",
  honeymoon: "bg-pink-100 text-pink-700",
  nature: "bg-emerald-100 text-emerald-700",
  trekking: "bg-orange-100 text-orange-700",
  "road trip": "bg-amber-100 text-amber-700",
  national: "bg-sky-100 text-sky-700",
  international: "bg-indigo-100 text-indigo-700",
  bike: "bg-yellow-100 text-yellow-700",
  car: "bg-cyan-100 text-cyan-700",
  bus: "bg-teal-100 text-teal-700",
  boat: "bg-blue-100 text-blue-700",
};

const ViewbySelected = () => {
  const { theme } = useParams();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const Navi = useNavigate();
  useEffect(() => {
    const controller = new AbortController();

    const fetchTrips = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/gettrips`,
          { signal: controller.signal },
        );

        if (!Array.isArray(data?.alltrips)) {
          throw new Error(
            "The trips response did not contain a valid trip list.",
          );
        }

        const selectedTheme = theme?.trim().toLowerCase();
        setTrips(
          data.alltrips.filter((trip) => {
            const values = [
              trip?.tripType,
              ...(Array.isArray(trip?.triptypes) ? trip.triptypes : []),
              ...(Array.isArray(trip?.tripride) ? trip.tripride : []),
            ];

            return values.some(
              (value) =>
                typeof value === "string" &&
                value.trim().toLowerCase() === selectedTheme,
            );
          }),
        );
      } catch (requestError) {
        if (!controller.signal.aborted) {
          console.error("Error fetching trips by theme:", requestError);
          setError(
            requestError?.response?.data?.message ||
              requestError.message ||
              "Unable to load trips. Please try again.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchTrips();
    return () => controller.abort();
  }, [theme]);

  return (
    <main className="font-roboto px-4 py-8 min-h-screen pt-20">
      <aside>
        <button
          onClick={() => Navi("/")}
          className="flex items-center bg-slate-100 hover:bg-slate-200 rounded-full p-2 gap-2"
        >
          <Icons.leftarrow className="text-primary  h-5 " />
          <span className="font-roboto text-lg text-primary font-semibold">
            Back
          </span>
        </button>
        <h1 className="text-center text-3xl md:text-4xl font-semibold text-primary">
          {theme} Trips
        </h1>
      </aside>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loading />
        </div>
      ) : error ? (
        <p className="text-center text-red-600 py-10">{error}</p>
      ) : trips.length === 0 ? (
        <Nodatafound message={`No ${theme} trips are available yet.`} />
      ) : (
        <div className="flex flex-wrap justify-center gap-7 py-10">
          {trips.map((trip, index) => (
            <article
              key={trip?._id || index}
              className="bg-white w-full max-w-[300px] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="relative">
                <img
                  src={trip?.images?.[0] || temp}
                  alt={trip?.tripname || `${theme} trip`}
                  className="w-full h-44 object-cover"
                />
                <FavoriteButton tripId={trip?._id} />
                <div className="absolute top-3 right-0 bg-primary text-buttontext px-3 py-1 rounded-full text-sm">
                  ₹{trip?.price}
                </div>
              </div>

              <div className="p-4">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <FaLocationDot className="text-red-500" />
                  {trip?.location}
                </h2>
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {trip?.tripname}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {trip?.triptypes?.map((type, typeIndex) => (
                    <span
                      key={`${type}-${typeIndex}`}
                      className={`text-sm px-3 py-1 rounded-full ${
                        tripColors[type?.toLowerCase()] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {type}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-3 text-sm text-gray-500">
                  <span>
                    {trip?.days} days - {trip?.nights} nights
                  </span>
                  <span className="flex items-center gap-1">
                    <IoMdTime /> {trip?.duration} Days
                  </span>
                </div>

                <Link
                  to={`/viewd/${trip._id}`}
                  className="block w-full mt-4 bg-primary text-buttontext text-center py-2 rounded-lg hover:bg-primary/70 hover:text-secondary transition-all duration-200"
                >
                  View Details <Icons.Right className="inline-block ml-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default ViewbySelected;
