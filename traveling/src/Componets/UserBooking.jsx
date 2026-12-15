import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Icons from "../Common/Icons";
import placeholderImage from "../assets/image.webp";
import Loading from "../Common/Loading";
import { toast } from "react-toastify";

const bookingTabs = [
  { id: "pending", label: "Pending" },
  { id: "confirmed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

const getMinimumRequestDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const UserBooking = () => {
  const [selected, setSelected] = useState("pending");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dateRequestBookingId, setDateRequestBookingId] = useState("");
  const [requestedDate, setRequestedDate] = useState("");
  const [actionBookingId, setActionBookingId] = useState("");
  const token = localStorage.getItem("token");
  const minimumRequestDate = getMinimumRequestDate();

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/user/bookings`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (!Array.isArray(data.bookings)) {
        throw new Error("Unexpected response while loading bookings.");
      }
      setBookings(data.bookings);
    } catch (requestError) {
      setError(
        requestError?.response?.data?.message ||
          requestError?.message ||
          "Unable to load your bookings.",
      );
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const visibleBookings = bookings.filter(
    (booking) => booking.status === selected,
  );

  const submitDateChangeRequest = async (event) => {
    event.preventDefault();
    if (!dateRequestBookingId || !requestedDate) {
      return;
    }

    setActionBookingId(dateRequestBookingId);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/bookings/${dateRequestBookingId}/date-change-request`,
        { requestedDate },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      toast.success(data.message || "Date-change request sent for review.");
      setDateRequestBookingId("");
      setRequestedDate("");
      await loadBookings();
    } catch (requestError) {
      toast.error(
        requestError?.response?.data?.message ||
          requestError.message ||
          "Unable to submit the date-change request.",
      );
    } finally {
      setActionBookingId("");
    }
  };

  const submitCancellationRequest = async (bookingId) => {
    if (
      !window.confirm(
        "Send a cancellation request to the admin? Your booking will remain active until it is reviewed.",
      )
    ) {
      return;
    }

    setActionBookingId(bookingId);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/bookings/${bookingId}/cancellation-request`,
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );
      toast.success(data.message || "Cancellation request sent for review.");
      await loadBookings();
    } catch (requestError) {
      toast.error(
        requestError?.response?.data?.message ||
          requestError.message ||
          "Unable to submit the cancellation request.",
      );
    } finally {
      setActionBookingId("");
    }
  };

  return (
    <main className="min-h-screen bg-slate-600/50 px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl pt-12">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Traveler Dashboard
            </p>
            <h1 className="mt-1 font-roboto text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              My Bookings
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Manage your upcoming adventures, traveler details, and payment
              status.
            </p>
          </div>
          <Link
            to="/Alltrips"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-button px-4 py-2.5 text-sm font-semibold text-buttontext shadow-sm transition hover:bg-primary"
          >
            <Icons.Plane aria-hidden="true" className="text-xs" />
            <span>Explore more trips</span>
          </Link>
        </header>

        <nav
          aria-label="Filter bookings by status"
          className="mb-8 inline-flex w-full flex-wrap gap-2 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm sm:w-auto"
        >
          {bookingTabs.map((tab) => {
            const count = bookings.filter(
              (booking) => booking.status === tab.id,
            ).length;
            const isActive = selected === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelected(tab.id)}
                aria-pressed={isActive}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition sm:flex-initial ${
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>

        {loading ? (
          <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <Loading />
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50/80 p-8 text-center shadow-sm"
          >
            <p className="text-sm font-medium text-red-700">{error}</p>
            <button
              type="button"
              onClick={loadBookings}
              className="mt-4 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800"
            >
              Try again
            </button>
          </div>
        ) : visibleBookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Icons.Plane className="text-2xl" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-roboto text-xl font-bold text-slate-800">
              No{" "}
              {bookingTabs
                .find((tab) => tab.id === selected)
                ?.label.toLowerCase()}{" "}
              bookings
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              Your bookings will appear here once your reservation is created
              and payment is verified.
            </p>
            <Link
              to="/Alltrips"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90"
            >
              <span>Browse trips</span>
              <Icons.Right aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {visibleBookings.map((booking) => {
              const trip = booking.trip || {};
              const tripImage =
                trip.mainimg || trip.images?.[0] || placeholderImage;
              const duration = `${trip.days || trip.duration || 0} days${
                trip.nights ? ` / ${trip.nights} nights` : ""
              }`;
              const travelers = Array.isArray(booking.travelers)
                ? booking.travelers
                : [];
              const hasPendingRequest =
                booking.dateChangeRequest?.status === "pending" ||
                booking.cancellationRequest?.status === "pending";
              const requestedDateLabel = booking.dateChangeRequest
                ?.requestedDate
                ? new Date(
                    booking.dateChangeRequest.requestedDate,
                  ).toLocaleDateString("en-IN")
                : "the requested date";
              const canRequestChanges =
                booking.status !== "cancelled" &&
                ["authorized", "captured"].includes(booking.paymentStatus);
              const locationLabel = [trip.location, trip.country]
                .filter(Boolean)
                .join(", ");
              const statusBadgeStyle =
                booking.status === "confirmed"
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20"
                  : booking.status === "cancelled"
                    ? "bg-red-50 text-red-700 ring-1 ring-red-600/20"
                    : "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20";

              return (
                <article
                  key={booking._id}
                  className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="flex flex-col gap-5 p-5 sm:flex-row sm:p-6">
                    <div className="relative shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-56">
                      <img
                        src={tripImage}
                        alt={trip.tripname || "Booked trip"}
                        className="h-48 w-full object-cover sm:h-full sm:min-h-[176px]"
                      />
                      <span
                        className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold capitalize backdrop-blur-sm ${
                          booking.status === "confirmed"
                            ? "bg-emerald-600/90 text-white"
                            : booking.status === "cancelled"
                              ? "bg-red-600/90 text-white"
                              : "bg-amber-500/90 text-white"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h2 className="font-roboto text-xl font-bold text-slate-900">
                              {trip.tripname || "Trip"}
                            </h2>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${statusBadgeStyle}`}
                            >
                              {booking.status}
                            </span>
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                            {trip.details ||
                              "Trip details are available on the trip page."}
                          </p>
                        </div>

                        <div className="shrink-0 rounded-xl bg-slate-50 px-4 py-2.5 sm:text-right">
                          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                            Total Paid
                          </p>
                          <p className="mt-0.5 text-lg font-bold text-slate-900">
                            {booking.currency}{" "}
                            {Number(booking.totalPrice).toLocaleString("en-IN")}
                          </p>
                          <p className="mt-0.5 text-xs capitalize text-slate-500">
                            Payment:{" "}
                            <span className="font-semibold text-slate-700">
                              {booking.paymentStatus}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs text-slate-600 sm:grid-cols-4">
                        <div className="flex items-start gap-2">
                          <Icons.Location
                            className="mt-0.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <span className="block text-[11px] text-slate-400">
                              Destination
                            </span>
                            <span className="truncate font-semibold text-slate-800">
                              {locationLabel || "TBA"}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Icons.Duration
                            className="mt-0.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block text-[11px] text-slate-400">
                              Duration
                            </span>
                            <span className="font-semibold text-slate-800">
                              {duration}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Icons.Date
                            className="mt-0.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block text-[11px] text-slate-400">
                              Trip date
                            </span>
                            <span className="font-semibold text-slate-800">
                              {booking.travelDate
                                ? new Date(
                                    booking.travelDate,
                                  ).toLocaleDateString("en-IN")
                                : "Not scheduled"}
                            </span>
                          </div>
                        </div>

                        <div>
                          <span className="block text-[11px] text-slate-400">
                            Travelers
                          </span>
                          <span className="font-semibold text-slate-800">
                            {booking.travelerCount}{" "}
                            {booking.travelerCount === 1
                              ? "traveler"
                              : "travelers"}
                          </span>
                        </div>
                      </div>

                      {travelers.length > 0 && (
                        <div>
                          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Added Travelers ({travelers.length})
                          </h3>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {travelers.map((traveler) => (
                              <li
                                key={traveler._id}
                                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2 text-xs text-slate-600"
                              >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold uppercase text-primary">
                                  {traveler.name?.charAt(0) || "T"}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate font-semibold text-slate-800">
                                    {traveler.name}
                                    {traveler.age !== undefined && (
                                      <span className="ml-1.5 font-normal text-slate-500">
                                        · Age {traveler.age}
                                      </span>
                                    )}
                                  </p>
                                  {(traveler.email || traveler.phonenumber) && (
                                    <p className="truncate text-[11px] text-slate-500">
                                      {[traveler.email, traveler.phonenumber]
                                        .filter(Boolean)
                                        .join(" · ")}
                                    </p>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      {booking.createdAt && (
                        <span>
                          Booked on{" "}
                          <span className="font-medium text-slate-700">
                            {new Date(booking.createdAt).toLocaleDateString(
                              "en-IN",
                            )}
                          </span>
                        </span>
                      )}
                      {booking.dateChangeRequest?.status &&
                        booking.dateChangeRequest.status !== "pending" && (
                          <span className="capitalize">
                            Date request:{" "}
                            <strong className="font-semibold text-slate-700">
                              {booking.dateChangeRequest.status}
                            </strong>
                          </span>
                        )}
                      {booking.cancellationRequest?.status &&
                        booking.cancellationRequest.status !== "pending" && (
                          <span className="capitalize">
                            Cancellation:{" "}
                            <strong className="font-semibold text-slate-700">
                              {booking.cancellationRequest.status}
                            </strong>
                          </span>
                        )}
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      {canRequestChanges &&
                        (hasPendingRequest ? (
                          <p className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800">
                            {booking.dateChangeRequest?.status === "pending"
                              ? `Date change for ${requestedDateLabel} awaiting admin review.`
                              : "Cancellation request awaiting admin review."}
                          </p>
                        ) : dateRequestBookingId === booking._id ? (
                          <form
                            onSubmit={submitDateChangeRequest}
                            className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm"
                          >
                            <label
                              htmlFor={`requested-date-${booking._id}`}
                              className="sr-only"
                            >
                              Requested trip date
                            </label>
                            <input
                              id={`requested-date-${booking._id}`}
                              type="date"
                              min={minimumRequestDate}
                              value={requestedDate}
                              onChange={(event) =>
                                setRequestedDate(event.target.value)
                              }
                              required
                              className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-800 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                            <button
                              type="submit"
                              disabled={actionBookingId === booking._id}
                              className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-primary/90 disabled:opacity-50"
                            >
                              {actionBookingId === booking._id
                                ? "Sending..."
                                : "Send request"}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setDateRequestBookingId("");
                                setRequestedDate("");
                              }}
                              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
                            >
                              Cancel
                            </button>
                          </form>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setDateRequestBookingId(booking._id);
                                setRequestedDate("");
                              }}
                              className="rounded-xl border border-primary/40 bg-white px-3.5 py-2 text-xs font-semibold text-primary transition hover:border-primary hover:bg-primary/5"
                            >
                              {booking.travelDate
                                ? "Request date change"
                                : "Request trip date"}
                            </button>
                            <button
                              type="button"
                              disabled={actionBookingId === booking._id}
                              onClick={() =>
                                submitCancellationRequest(booking._id)
                              }
                              className="rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                            >
                              Request cancellation
                            </button>
                          </>
                        ))}

                      {trip._id ? (
                        <Link
                          to={`/viewd/${trip._id}`}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-button px-4 py-2 text-xs font-semibold text-buttontext transition hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                        >
                          <span>View trip</span>
                          <Icons.Right aria-hidden="true" />
                        </Link>
                      ) : (
                        <span className="text-xs font-medium text-slate-400">
                          Trip no longer available
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};

export default UserBooking;
