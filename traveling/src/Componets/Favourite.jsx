import React from "react";
import { Link } from "react-router-dom";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdTime } from "react-icons/io";
import Loading from "../Common/Loading";
import Nodatafound from "../Common/Nodatafound";
import Icons from "../Common/Icons";
import FavoriteButton from "../Common/FavoriteButton";
import { useFavorites } from "../Common/FavoritesContext";
import temp from "../assets/image.webp";

const tripColors = {
  Solo: "bg-blue-100 text-blue-700",
  Family: "bg-green-100 text-green-700",
  Friends: "bg-purple-100 text-purple-700",
  Trekking: "bg-orange-100 text-orange-700",
  Honeymoon: "bg-pink-100 text-pink-700",
  Nature: "bg-emerald-100 text-emerald-700",
};

const Favourite = () => {
  const { favorites, loading, error, isAuthenticated } = useFavorites();

  return (
    <main className="min-h-screen bg-slate-600/50 px-5 py-10 sm:px-10">
      <header className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Your saved journeys
        </p>
        <h1 className="mt-2 font-roboto text-3xl font-semibold text-secondary sm:text-4xl">
          Favourite Trips
        </h1>
        {isAuthenticated && (
          <p className="mt-2 text-sm text-gray-600">
            {favorites.length} {favorites.length === 1 ? "trip" : "trips"} saved
          </p>
        )}
      </header>

      <section
        aria-label="Saved trips"
        className="mx-auto flex max-w-7xl flex-wrap justify-center gap-7 py-10"
      >
        {!isAuthenticated ? (
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <p className="text-gray-700">
              Sign in to view and manage your favourite trips.
            </p>
            <Link
              to="/login"
              className="mt-5 inline-flex rounded-lg bg-primary px-5 py-2.5 font-semibold text-white transition hover:bg-primary/85"
            >
              Sign in
            </Link>
          </div>
        ) : loading ? (
          <Loading />
        ) : error ? (
          <p role="alert" className="py-10 text-center text-red-600">
            {error}
          </p>
        ) : favorites.length === 0 ? (
          <div className="text-center text-gray-500">
            <Nodatafound message="No favourite trips yet. Tap the heart on a trip card to save one." />
            <Link
              to="/mybooking"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
            >
              Explore trips <Icons.Right aria-hidden="true" />
            </Link>
          </div>
        ) : (
          favorites.map((trip) => (
            <article
              key={trip._id}
              className="w-full max-w-[300px] overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative">
                <img
                  src={trip.images?.[0] || trip.mainimg || temp}
                  alt={trip.tripname || "Saved trip"}
                  className="h-44 w-full object-cover"
                />
                <FavoriteButton tripId={trip._id} />
                <span className="absolute right-3 top-3 rounded-full bg-primary px-3 py-1 text-sm text-buttontext">
                  ₹{Number(trip.price || 0).toLocaleString("en-IN")}
                </span>
              </div>

              <div className="p-4">
                <h2 className="flex items-center gap-2 text-lg font-semibold">
                  <FaLocationDot aria-hidden="true" className="text-red-500" />
                  {trip.location}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                  {trip.tripname}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {trip.triptypes?.map((type, index) => (
                    <span
                      key={`${type}-${index}`}
                      className={`rounded-full px-3 py-1 text-sm ${
                        tripColors[type] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {type}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                  <span>
                    {trip.days} days · {trip.nights} nights
                  </span>
                  <span className="flex items-center gap-1">
                    <IoMdTime aria-hidden="true" /> {trip.duration} days
                  </span>
                </div>

                <Link
                  to={`/viewd/${trip._id}`}
                  className="mt-4 block w-full rounded-lg bg-primary py-2 text-center text-buttontext transition hover:bg-primary/80 hover:text-secondary"
                >
                  View Details{" "}
                  <Icons.Right
                    aria-hidden="true"
                    className="ml-1 inline-block"
                  />
                </Link>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
};

export default Favourite;
