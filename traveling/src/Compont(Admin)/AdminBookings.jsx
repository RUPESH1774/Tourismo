import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { RefreshCw } from "lucide-react";
import Loading from "../Common/Loading";
import { toast } from "react-toastify";

const bookingStatuses = ["all", "pending", "confirmed", "cancelled"];

const formatDate = (value) => {
  if (!value) {
    return "Not available";
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : date.toLocaleString("en-IN");
};

const formatAmount = (amount, currency) => {
  const value = Number(amount);
  if (!Number.isFinite(value)) {
    return "Not available";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency || "INR",
    maximumFractionDigits: 2,
  }).format(value);
};

const statusClass = (status) => {
  if (status === "confirmed") {
    return "bg-emerald-100 text-emerald-800";
  }
  if (status === "cancelled") {
    return "bg-red-100 text-red-800";
  }
  return "bg-amber-100 text-amber-800";
};

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [processingBookingId, setProcessingBookingId] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem("token");

    const loadBookings = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/bookings`,
          {
            headers: { Authorization: `Bearer ${token}` },
            signal: controller.signal,
          },
        );

        if (!Array.isArray(data?.bookings)) {
          throw new Error("The bookings response did not contain a valid list.");
        }

        setBookings(data.bookings);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          console.error("Unable to load admin bookings:", requestError);
          setError(
            requestError?.response?.data?.message ||
              requestError.message ||
              "Unable to load bookings.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadBookings();
    return () => controller.abort();
  }, [reloadKey]);

  const filteredBookings = useMemo(() => {
    const query = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      if (statusFilter !== "all" && booking.status !== statusFilter) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchableValues = [
        booking._id,
        booking.razorpayOrderId,
        booking.paymentId,
        booking.user?.name,
        booking.user?.email,
        booking.user?.phonenumber,
        booking.trip?.tripname,
        booking.trip?.location,
        booking.trip?.country,
        ...(Array.isArray(booking.travelers)
          ? booking.travelers.flatMap((traveler) => [
              traveler.name,
              traveler.email,
              traveler.phonenumber,
            ])
          : []),
      ];

      return searchableValues.some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(query),
      );
    });
  }, [bookings, search, statusFilter]);

  const reviewBookingRequest = async (bookingId, requestType, decision) => {
    if (
      requestType === "cancellation" &&
      decision === "approve" &&
      !window.confirm(
        "Approve cancellation? This will mark the booking cancelled. Process any eligible refund separately.",
      )
    ) {
      return;
    }

    setProcessingBookingId(bookingId);
    try {
      const { data } = await axios.patch(
        `${import.meta.env.VITE_API_URL}/api/admin/bookings/${bookingId}/requests`,
        { requestType, decision },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } },
      );
      toast.success(data.message || "Booking request reviewed.");
      setReloadKey((key) => key + 1);
    } catch (requestError) {
      toast.error(
        requestError?.response?.data?.message ||
          requestError.message ||
          "Unable to review booking request.",
      );
    } finally {
      setProcessingBookingId("");
    }
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Trip management
          </p>
          <h1 className="mt-2 text-3xl font-bold text-secondary">
            Trip Bookings
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Review who booked, trip details, payment status, and traveler
            information.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setReloadKey((key) => key + 1)}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-wait disabled:opacity-60"
        >
          <RefreshCw size={17} aria-hidden="true" />
          Refresh
        </button>
      </header>

      <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="w-full lg:max-w-md">
            <span className="sr-only">Search bookings</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by traveler, trip, email, or booking ID"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </label>
          <nav
            aria-label="Filter bookings by status"
            className="flex flex-wrap gap-2"
          >
            {bookingStatuses.map((status) => {
              const count =
                status === "all"
                  ? bookings.length
                  : bookings.filter((booking) => booking.status === status)
                      .length;

              return (
                <button
                  key={status}
                  type="button"
                  aria-pressed={statusFilter === status}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-full px-3 py-2 text-sm font-semibold capitalize transition ${
                    statusFilter === status
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {status} <span className="ml-1 opacity-80">({count})</span>
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center rounded-2xl bg-white p-10">
          <Loading />
        </div>
      ) : error ? (
        <section
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800"
        >
          <p>{error}</p>
          <button
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
            className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
          >
            Try again
          </button>
        </section>
      ) : filteredBookings.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <h2 className="text-lg font-semibold text-gray-800">
            {bookings.length === 0 ? "No bookings yet" : "No matching bookings"}
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {bookings.length === 0
              ? "Bookings will appear here when travelers book a trip."
              : "Try changing the status filter or search terms."}
          </p>
        </section>
      ) : (
        <section aria-label="Bookings" className="space-y-4">
          {filteredBookings.map((booking) => {
            const trip = booking.trip || {};
            const user = booking.user || {};
            const travelers = Array.isArray(booking.travelers)
              ? booking.travelers
              : [];

            return (
              <article
                key={booking._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-bold text-gray-900">
                        {trip.tripname || "Trip"}
                      </h2>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClass(booking.status)}`}
                      >
                        {booking.status || "pending"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">
                      {[trip.location, trip.country].filter(Boolean).join(", ") ||
                        "Destination unavailable"}
                      {" · "}
                      {trip.days || trip.duration || 0} days / {trip.nights || 0}{" "}
                      nights
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-lg font-bold text-gray-900">
                      {formatAmount(booking.totalPrice, booking.currency)}
                    </p>
                    <p className="text-sm capitalize text-gray-500">
                      Payment: {booking.paymentStatus || "unknown"}
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 p-5 md:grid-cols-2">
                  <section>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500">
                      Booking contact
                    </h3>
                    {user._id ? (
                      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                        <dt className="text-gray-500">Name</dt>
                        <dd className="font-medium text-gray-900">
                          {user.name || "Not available"}
                        </dd>
                        <dt className="text-gray-500">Email</dt>
                        <dd className="break-all text-gray-800">
                          {user.email || "Not available"}
                        </dd>
                        <dt className="text-gray-500">Phone</dt>
                        <dd className="text-gray-800">
                          {user.phonenumber || "Not available"}
                        </dd>
                        <dt className="text-gray-500">Gender</dt>
                        <dd className="capitalize text-gray-800">
                          {user.gender || "Not available"}
                        </dd>
                      </dl>
                    ) : (
                      <p className="mt-3 text-sm text-gray-500">
                        Booking contact is no longer available.
                      </p>
                    )}
                  </section>

                  <section>
                    <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500">
                      Booking information
                    </h3>
                    <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                      <dt className="text-gray-500">Booked</dt>
                      <dd className="text-gray-800">
                        {formatDate(booking.createdAt)}
                      </dd>
                      <dt className="text-gray-500">Travelers</dt>
                      <dd className="text-gray-800">
                        {booking.travelerCount || travelers.length + 1}
                      </dd>
                      <dt className="text-gray-500">Travel date</dt>
                      <dd className="text-gray-800">
                        {booking.travelDate
                          ? new Date(booking.travelDate).toLocaleDateString(
                              "en-IN",
                            )
                          : "Not scheduled"}
                      </dd>
                      <dt className="text-gray-500">Booking ID</dt>
                      <dd className="break-all font-mono text-xs text-gray-700">
                        {booking._id}
                      </dd>
                      {booking.razorpayOrderId && (
                        <>
                          <dt className="text-gray-500">Payment order</dt>
                          <dd className="break-all font-mono text-xs text-gray-700">
                            {booking.razorpayOrderId}
                          </dd>
                        </>
                      )}
                      {booking.paymentId && (
                        <>
                          <dt className="text-gray-500">Payment ID</dt>
                          <dd className="break-all font-mono text-xs text-gray-700">
                            {booking.paymentId}
                          </dd>
                        </>
                      )}
                    </dl>
                  </section>
                </div>

                <section className="border-t border-gray-100 p-5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500">
                    Change and cancellation requests
                  </h3>
                  {!booking.dateChangeRequest &&
                  !booking.cancellationRequest ? (
                    <p className="mt-3 text-sm text-gray-500">
                      No requests from the traveler.
                    </p>
                  ) : (
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      {booking.dateChangeRequest && (
                        <div className="rounded-xl border border-gray-200 p-4">
                          <p className="font-semibold text-gray-800">
                            Date change{" "}
                            <span className="ml-1 text-sm font-normal capitalize text-gray-500">
                              ({booking.dateChangeRequest.status})
                            </span>
                          </p>
                          <p className="mt-2 text-sm text-gray-600">
                            Requested date:{" "}
                            {booking.dateChangeRequest.requestedDate
                              ? new Date(
                                  booking.dateChangeRequest.requestedDate,
                                ).toLocaleDateString("en-IN")
                              : "Not provided"}
                          </p>
                          {booking.dateChangeRequest.status === "pending" && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              <button
                                type="button"
                                disabled={
                                  processingBookingId === booking._id
                                }
                                onClick={() =>
                                  reviewBookingRequest(
                                    booking._id,
                                    "date-change",
                                    "approve",
                                  )
                                }
                                className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                              >
                                Approve date
                              </button>
                              <button
                                type="button"
                                disabled={
                                  processingBookingId === booking._id
                                }
                                onClick={() =>
                                  reviewBookingRequest(
                                    booking._id,
                                    "date-change",
                                    "reject",
                                  )
                                }
                                className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {booking.cancellationRequest && (
                        <div className="rounded-xl border border-gray-200 p-4">
                          <p className="font-semibold text-gray-800">
                            Cancellation{" "}
                            <span className="ml-1 text-sm font-normal capitalize text-gray-500">
                              ({booking.cancellationRequest.status})
                            </span>
                          </p>
                          {booking.cancellationRequest.status === "pending" && (
                            <>
                              <p className="mt-2 text-xs text-gray-500">
                                Approving marks the booking cancelled; any
                                eligible refund must be processed separately.
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  disabled={
                                    processingBookingId === booking._id
                                  }
                                  onClick={() =>
                                    reviewBookingRequest(
                                      booking._id,
                                      "cancellation",
                                      "approve",
                                    )
                                  }
                                  className="rounded-lg bg-red-700 px-3 py-2 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-50"
                                >
                                  Approve cancellation
                                </button>
                                <button
                                  type="button"
                                  disabled={
                                    processingBookingId === booking._id
                                  }
                                  onClick={() =>
                                    reviewBookingRequest(
                                      booking._id,
                                      "cancellation",
                                      "reject",
                                    )
                                  }
                                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                                >
                                  Reject
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </section>

                <section className="border-t border-gray-100 bg-slate-50 p-5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500">
                    Additional travelers ({travelers.length})
                  </h3>
                  {travelers.length === 0 ? (
                    <p className="mt-3 text-sm text-gray-500">
                      No additional traveler details were saved for this
                      booking.
                    </p>
                  ) : (
                    <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {travelers.map((traveler) => (
                        <div
                          key={traveler._id}
                          className="rounded-xl border border-gray-200 bg-white p-4"
                        >
                          <p className="font-semibold text-gray-900">
                            {traveler.name || "Traveler"}
                          </p>
                          <p className="mt-2 break-all text-sm text-gray-600">
                            {traveler.email || "Email unavailable"}
                          </p>
                          <p className="text-sm text-gray-600">
                            {traveler.phonenumber || "Phone unavailable"}
                          </p>
                          <p className="mt-2 text-xs text-gray-500">
                            Age: {traveler.age ?? "—"} · ID:{" "}
                            {traveler.identity || "Not provided"}
                            {traveler.maskedIdentityNumber
                              ? ` (${traveler.maskedIdentityNumber})`
                              : ""}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
};

export default AdminBookings;
