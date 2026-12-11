import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Icons from "../Common/icons";
import Nodatafound from "../Common/Nodatafound";
import Loading from "../Common/Loading";

const tabs = ["Itinerary", "Tour Details", "Tour Information", "Need to Know"];

const facilityIcons = {
  meals: "🍽️",
  breakfast: "🍽️",
  lunch: "🍽️",
  dinner: "🍽️",
  transport: "🚐",
  hotel: "🏨",
  guide: "🧑‍💼",
};

const tripRideIcons = {
  bike: "🏍️",
  car: "🚗",
  train: "🚆",
  plane: "✈️",
  boat: "⛴️",
  bus: "🚐",
  campervan: "🚐",
  ferry: "⛴️",
  helicopter: "🚁",
  rideshare: "🚘",
};

const tripColors = {
  Solo: "bg-blue-100 text-blue-700",
  Family: "bg-green-100 text-green-700",
  Friends: "bg-purple-100 text-purple-700",
  Trekking: "bg-orange-100 text-orange-700",
  Honeymoon: "bg-pink-100 text-pink-700",
  Nature: "bg-emerald-100 text-emerald-700",
  Bike: "bg-amber-100 text-amber-700",
  Car: "bg-sky-100 text-sky-700",
  Bus: "bg-indigo-100 text-indigo-700",
  Boat: "bg-cyan-100 text-cyan-700",
};

const Viewdetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [active, setActive] = useState("Itinerary");
  const [alldata, setAlldata] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImg, setSelectedImg] = useState("");
  const [members, setMembers] = useState(1);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/gettrips?tripid=${id}`,
        );
        setAlldata(data);
        setSelectedImg(data?.trip?.bgimg || data?.trip?.images?.[0] || "");
      } catch (error) {
        console.error("Error fetching trip details:", error);
        setAlldata(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTrip();
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  const trip = alldata?.trip;

  if (!trip) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Nodatafound message="Select a trip first or trip not found." />
      </div>
    );
  }

  const unitPrice = Number(trip.price || 0);
  const totalPrice = unitPrice * members;
  const heroImage = selectedImg || trip.bgimg || trip.images?.[0];

  return (
    <main className="viewdetails-page min-h-screen bg-slate-300/80 font-roboto py-10">
      {/* HERO BANNER */}
      <section className="viewdetails-hero relative w-full">
        {heroImage ? (
          <img
            className="viewdetails-hero-image w-full h-56 sm:h-72 md:h-80 lg:h-[420px] object-cover bg-slate-200 transition-all duration-300"
            src={heroImage}
            alt={trip.tripname || "Trip background"}
          />
        ) : (
          <div className="w-full h-56 sm:h-72 md:h-80 lg:h-[420px] bg-slate-200 animate-pulse" />
        )}

        <div className="viewdetails-hero-overlay absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20 pointer-events-none" />

        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="viewdetails-back-button absolute top-4 left-4 sm:top-6 sm:left-8 md:top-10 md:left-12 flex items-center gap-2 px-4 py-2 rounded-full bg-white/75 hover:bg-white backdrop-blur-md text-secondary shadow-md transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Icons.leftarrow className="w-4 h-4" />
          <span className="font-semibold text-sm sm:text-base">Back</span>
        </button>
      </section>

      {/* MAIN 12-COLUMN LAYOUT */}
      <div className="viewdetails-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT COLUMN: TRIP DETAILS + TABS */}
        <div className="viewdetails-details lg:col-span-7 space-y-6 min-w-0">
          {/* Header Info */}
          <div className="viewdetails-trip-intro capitalize">
            <h1 className="text-2xl sm:text-3xl font-bold text-primary leading-snug">
              {trip.tripname}
            </h1>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-gray-600 text-base sm:text-lg">
              <span>
                {trip.days} Days &amp; {trip.nights} Nights
              </span>
              <span className="text-gray-300">•</span>
              <span>30+ Visited &amp; counting</span>
            </div>
          </div>

          <hr className="border-t-2 border-primary/20" />

          {/* Duration */}
          <div>
            <h2 className="text-xl font-semibold text-primary mb-2">
              Duration
            </h2>
            <div className="flex items-center gap-3 text-gray-700">
              <Icons.Duration className="text-2xl text-primary" />
              <p className="font-medium text-lg">{trip.duration} Days</p>
            </div>
          </div>

          <hr className="border-t-2 border-primary/20" />

          {/* Tour Includes */}
          <div>
            <h2 className="text-xl font-semibold text-primary mb-3">
              Tour Includes
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm text-gray-700 capitalize">
              {trip.include?.map((item, index) => {
                const key = item.trim().toLowerCase();
                return (
                  <div
                    key={index}
                    className="viewdetails-feature-card flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100"
                  >
                    <span>{facilityIcons[key] || "✔️"}</span>
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <hr className="border-t-2 border-primary/20" />

          {/* Tour Ride */}
          <div>
            <h2 className="text-xl font-semibold text-primary mb-3">
              Tour Ride
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm text-gray-700 capitalize">
              {trip.tripride?.map((item, index) => {
                const key = item.trim().toLowerCase();
                return (
                  <div
                    key={index}
                    className="viewdetails-feature-card flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100"
                  >
                    <span>{tripRideIcons[key] || "✔️"}</span>
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <hr className="border-t-2 border-primary/20" />

          {/* Tour Highlights */}
          <div>
            <h2 className="text-xl font-semibold text-primary mb-3">
              Tour Highlights
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {trip.highlights?.map((highlight, index) => (
                <li key={index} className="leading-relaxed break-words">
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <hr className="border-t-2 border-primary/20" />

          {/* Destinations by Theme */}
          <div>
            <h2 className="text-xl font-semibold text-primary mb-3 capitalize">
              Destinations by theme
            </h2>
            <div className="flex flex-wrap gap-2">
              {trip.triptypes?.map((type) => (
                <span
                  key={type}
                  className={`viewdetails-theme-chip text-sm font-medium px-3.5 py-1 rounded-full ${
                    tripColors[type] || "bg-slate-100 text-slate-700"
                  }`}
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          <hr className="border-t-2 border-primary/20" />

          {/* TABS */}
          <div className="viewdetails-tabs flex gap-2 overflow-x-auto whitespace-nowrap py-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActive(tab)}
                className={`viewdetails-tab-button shrink-0 px-4 py-2 rounded-full border text-sm md:text-base transition-all duration-200 cursor-pointer ${
                  active === tab
                    ? "bg-primary text-white border-primary font-semibold shadow-sm"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* TAB CONTENT */}
          <div className="viewdetails-tab-panel bg-slate-50/70 border border-slate-100 rounded-2xl p-5 sm:p-6">
            {active === "Itinerary" && (
              <div className="viewdetails-tab-content">
                <h3 className="font-semibold text-xl text-secondary mb-4">
                  Itinerary{" "}
                  <span className="text-sm font-normal">(Day Wise)</span>
                </h3>
                <div className="space-y-4 border-l-2 border-primary/30 pl-4">
                  {trip.itinerary?.map((item, index) => (
                    <div key={index} className="relative">
                      <span className="inline-block text-xs font-semibold bg-primary/15 text-primary px-2.5 py-0.5 rounded-full mb-1">
                        Day {index + 1}
                      </span>
                      <p className="text-gray-700 leading-relaxed break-words">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active === "Tour Details" && (
              <div className="viewdetails-tab-content space-y-2">
                <h3 className="font-semibold text-xl text-secondary">
                  Tour Details{" "}
                  <span className="font-light text-sm text-primary italic">
                    Best facilities with no added cost
                  </span>
                </h3>
                <p className="font-medium text-sm text-primary italic">
                  Accommodation Details
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 pt-2">
                  {trip.facilities?.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {active === "Tour Information" && (
              <div className="viewdetails-tab-content space-y-2">
                <h3 className="font-semibold text-xl text-secondary">
                  Tour Information{" "}
                  <span className="font-light text-sm text-primary italic">
                    Read this to prepare for your tour in the best way!
                  </span>
                </h3>
                <p className="font-medium text-sm text-primary italic">
                  Accommodations &amp; Notes
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 pt-2">
                  {trip.information?.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {active === "Need to Know" && (
              <div className="viewdetails-tab-content space-y-6 text-gray-700">
                <div>
                  <h3 className="font-semibold text-xl text-secondary">
                    Need to Know{" "}
                    <span className="font-light text-sm text-primary italic">
                      (Things to consider before the trip!)
                    </span>
                  </h3>
                  <p className="font-medium text-base text-primary italic mt-2">
                    Documents Required For Travel
                  </p>
                  <ul className="list-disc list-inside space-y-1.5 mt-2 text-sm sm:text-base">
                    <li>ADULT: Voter ID / Passport / Driving Licence</li>
                    <li>CHILD: Passport / Aadhaar Card / School ID</li>
                    <li>INFANT: Aadhaar Card / Birth Certificate</li>
                    <li>
                      ID card, ID type, and ID number are mandatory at booking;
                      please carry the same ID on tour.
                    </li>
                    <li>
                      For NRI and Foreign National guests, Passport + Valid
                      Indian Visa / OCI / PIO Card is mandatory.
                    </li>
                    <li>Carry two passport-size photographs.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-lg text-secondary">
                    Payment Terms{" "}
                    <span className="font-light text-sm text-primary italic">
                      Transparent &amp; crystal clear
                    </span>
                  </h4>
                  <ul className="list-disc list-inside space-y-1.5 mt-2 text-sm sm:text-base">
                    <li>Guests can pay via Debit Card / Credit Card / UPI.</li>
                    <li>No hidden charges — 24/7 customer support.</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-lg text-secondary">
                    Remarks
                  </h4>
                  <ul className="list-disc list-inside space-y-1.5 mt-2 text-sm sm:text-base">
                    <li>
                      The listed tour price applies to Indian nationals only.
                    </li>
                    <li>
                      Pricing varies for NRIs or foreign nationals — contact
                      your travel advisor for details.
                    </li>
                    <li>
                      Standard hotel check-in and check-out times in India are
                      1:30 PM and 10:00 AM respectively.
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-lg text-primary">
                    Detailed Information about {trip.tripname}
                  </h4>
                  <ul className="list-disc list-inside space-y-1.5 mt-2 text-sm sm:text-base">
                    <li>Secure booking via UPI, cards, or bank transfer.</li>
                    <li>Transparent pricing without hidden fees.</li>
                    <li>24/7 customer support throughout your journey.</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: STICKY GALLERY + BOOKING SUMMARY */}
        <aside className="viewdetails-booking lg:col-span-5 space-y-5 lg:sticky lg:top-6 pt-12">
          {/* Interactive Thumbnail Gallery */}
          {trip.images?.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {trip.images.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedImg(img)}
                  className={`viewdetails-thumbnail w-24 h-20 sm:w-28 sm:h-24 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                    heroImage === img
                      ? "border-primary ring-2 ring-primary/30"
                      : "border-transparent opacity-85 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`trip-${index}`}
                    className="viewdetails-thumbnail-image w-full h-full object-cover hover:scale-110 transition-transform duration-500 ease-in-out"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Starting Price Pill */}
          <div className="viewdetails-price-card border border-slate-200 rounded-xl p-4 flex justify-between items-center shadow-sm bg-white">
            <span className="text-gray-600 font-medium">Starting From</span>
            <p className="text-xl font-bold text-primary">
              ₹{unitPrice.toLocaleString("en-IN")} only
            </p>
          </div>

          {/* Booking Summary Card */}
          <div className="viewdetails-summary-card border border-slate-200 rounded-2xl shadow-lg bg-white overflow-hidden">
            <div className="bg-primary/90 p-4">
              <h2 className="text-xl font-bold text-white">Booking Summary</h2>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex justify-between text-sm sm:text-base">
                <span className="text-gray-600">Price Per Person</span>
                <p className="font-semibold text-gray-800">
                  ₹{unitPrice.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="flex justify-between text-sm sm:text-base">
                <span className="text-gray-600">Location</span>
                <p className="font-semibold text-gray-800 capitalize">
                  {trip.location}
                </p>
              </div>

              {/* Interactive Traveler Counter */}
              <div className="flex justify-between items-center text-sm sm:text-base">
                <span className="text-gray-600">Travelers</span>
                <div className="flex items-center gap-3 border border-gray-300 rounded-full px-3 py-1">
                  <button
                    type="button"
                    aria-label="Decrease travelers"
                    onClick={() => setMembers((m) => Math.max(1, m - 1))}
                    className="viewdetails-counter-button text-lg font-bold text-gray-600 hover:text-primary cursor-pointer px-1"
                  >
                    −
                  </button>
                  <span className="font-semibold min-w-[20px] text-center">
                    {members}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase travelers"
                    onClick={() => setMembers((m) => m + 1)}
                    className="viewdetails-counter-button text-lg font-bold text-gray-600 hover:text-primary cursor-pointer px-1"
                  >
                    +
                  </button>
                </div>
              </div>

              <hr className="border-t-2 border-primary/20" />

              {/* Total */}
              <div className="flex justify-between items-center text-lg font-bold">
                <p>Total Price (incl. tax)</p>
                <p className="text-primary">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link to="/contact" className="w-full">
                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 w-full border border-gray-300 text-gray-700 rounded-xl px-4 py-3 hover:bg-gray-100 transition-all cursor-pointer"
                  >
                    <Icons.Help />
                    <span className="font-medium">Need Help?</span>
                  </button>
                </Link>

                <Link
                  to={token ? `/add-member/${trip._id}` : "/login"}
                  className="w-full"
                >
                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl px-4 py-3 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <Icons.Plane />
                    <span className="font-semibold tracking-wide">
                      Book Now 
                    </span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Viewdetails;
