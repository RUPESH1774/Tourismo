import { useEffect, useState } from "react";
import Icons from "../Common/Icons";
import axios from "axios";
import Nodatafound from "../Common/Nodatafound";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Alltrip = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingTripId, setDeletingTripId] = useState(null);
  const [tripToDelete, setTripToDelete] = useState(null);
  const [sortAscending, setSortAscending] = useState(true);
  useEffect(() => {
    const controller = new AbortController();

    const fetchTrips = async () => {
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

        setTrips(data.alltrips);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          console.error("Error fetching trips:", requestError);
          setError(
            requestError?.response?.data?.message ||
              requestError.message ||
              "Unable to load trips.",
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
  }, []);

  const handleDelete = async () => {
    if (!tripToDelete || deletingTripId !== null) {
      return;
    }

    setDeletingTripId(tripToDelete._id);
    try {
      const { data } = await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/admin/deletetrips`,
        { data: { tripid: tripToDelete._id } },
      );

      setTrips((currentTrips) =>
        currentTrips.filter(
          (currentTrip) => currentTrip._id !== tripToDelete._id,
        ),
      );
      toast.success(data?.message || "Trip deleted successfully.");
      setTripToDelete(null);
    } catch (requestError) {
      console.error("Error deleting trip:", requestError);
      toast.error(
        requestError?.response?.data?.message ||
          requestError.message ||
          "Unable to delete trip.",
      );
    } finally {
      setDeletingTripId(null);
    }
  };

  const sortedTrips = [...trips].sort((firstTrip, secondTrip) => {
    const comparison = (firstTrip.tripname || "").localeCompare(
      secondTrip.tripname || "",
      undefined,
      { sensitivity: "base" },
    );
    return sortAscending ? comparison : -comparison;
  });

  return (
    <div className="font-roboto w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex justify-between items-center px-3 mt-5  ">
        <h2 className="text-primary font-semibold text-3xl capitalize py-5">
          All Trip
        </h2>

        <aside>
          <button
            type="button"
            onClick={() => setSortAscending((current) => !current)}
            className="flex gap-2 items-center border-2 shadow-md shadow-slate-300 px-3 py-2 rounded-lg capitalize"
          >
            <Icons.Sort />
            <span className="text-lg">
              {sortAscending ? "Name A-Z" : "Name Z-A"}
            </span>
          </button>
        </aside>
      </div>

      {/* Card */}
      <div className=" mx-auto bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-lg font-semibold text-gray-800">All New Trips</h2>
        </div>

        {/* ✅ ONLY TABLE SCROLLS */}
        <div className="w-full overflow-x-auto">
          {loading ? (
            <p className="py-10 text-center text-gray-500">Loading trips...</p>
          ) : error ? (
            <p className="py-10 text-center text-red-600">{error}</p>
          ) : trips.length === 0 ? (
            <Nodatafound message={"No Trip are Created"} />
          ) : (
            <table className="w-full whitespace-nowrap text-sm">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="px-4 py-3 text-left">Trip Name</th>
                  <th className="px-4 py-3 text-left">Location</th>
                  <th className="px-4 py-3 text-left">Duration</th>
                  <th className="px-4 py-3 text-left">Price</th>
                  <th className="px-4 py-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {sortedTrips.map((trip, i) => (
                  <tr
                    key={trip?._id || i}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-3 font-medium text-primary">
                      <Link
                        to={`/viewd/${trip._id}`}
                        className="underline hover:text-primary/70"
                      >
                        {trip.tripname}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{trip.location}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {trip.days} days - {trip.nights} nights
                    </td>
                    <td className="px-4 py-3 font-semibold text-green-600">
                      ₹{trip.price}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setTripToDelete(trip)}
                        disabled={deletingTripId !== null}
                        className="text-red-600 bg-red-100 px-3 py-2 rounded-full hover:bg-red-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {tripToDelete && (
          <div className="fixed inset-0 bg-black/90 z-40 flex items-center justify-center">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="delete-trip-title"
              className="relative bg-white/90 p-6 rounded-lg shadow-md w-full max-w-md text-secondary"
            >
              <button
                className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-100 transition"
                type="button"
                disabled={deletingTripId !== null}
                onClick={() => setTripToDelete(null)}
              >
                <Icons.Close className="w-5 h-5 text-gray-500 hover:text-red-500" />
              </button>

              <h2 id="delete-trip-title" className="text-lg font-semibold mb-4">
                Delete this trip?
              </h2>

              <p className="mb-6">
                Are you sure you want to delete{" "}
                <strong>{tripToDelete.tripname}</strong> ?
              </p>

              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  disabled={deletingTripId !== null}
                  onClick={() => setTripToDelete(null)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={deletingTripId !== null}
                  className="bg-primary text-white px-4 py-2 rounded-lg shadow-md hover:bg-primary/80 transition"
                  onClick={handleDelete}
                >
                  {deletingTripId === tripToDelete._id
                    ? "Deleting..."
                    : "Delete Trip"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Alltrip;
