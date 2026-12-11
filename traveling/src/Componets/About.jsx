import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import video from "../assets/video.mp4";
import bookings from "../assets/Booking.webp";
import family from "../assets/About/family.webp";
import family1 from "../assets/About/family2.webp";
import family2 from "../assets/About/family3.webp";
import family3 from "../assets/About/family4.webp";
import family4 from "../assets/About/family2.avif";
import couple from "../assets/About/couple.webp";
import couple1 from "../assets/About/couple1.webp";
import friends from "../assets/About/Friends.webp";
import friends1 from "../assets/About/Friends1.webp";
import friends2 from "../assets/About/Friends2.webp";
import friends3 from "../assets/About/Friends3.webp";
import solo from "../assets/About/solo.avif";
import solo1 from "../assets/About/Solo1.webp";
import solo2 from "../assets/About/Solo2.webp";
import solo3 from "../assets/About/solo3.webp";
import Icons from "../Common/Icons";
import Loading from "../Common/Loading";
import FavoriteButton from "../Common/FavoriteButton";
import Feedbackform from "./Feedbackform";

const tripColors = {
  Solo: "bg-blue-100 text-blue-700",
  Family: "bg-green-100 text-green-700",
  Friends: "bg-purple-100 text-purple-700",
  Trekking: "bg-orange-100 text-orange-700",
  Honeymoon: "bg-pink-100 text-pink-700",
  Nature: "bg-emerald-100 text-emerald-700",
};

const customerPhotos = [
  family,
  family1,
  family2,
  family3,
  family4,
  couple,
  couple1,
  friends,
  friends1,
  friends2,
  friends3,
  solo,
  solo2,
  solo1,
  solo3,
];

const About = () => {
  const mainRef = useRef(null);
  const scrollRef = useRef(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState("");

  const handleReviewSubmitted = (review) => {
    if (review) {
      setReviews((currentReviews) => [review, ...currentReviews]);
    }
  };

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -350 : 350,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/gettrips`,
        );
        setTrips(data?.alltrips || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, []);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/user/reviews`,
        );
        setReviews(data.reviews || []);
      } catch (error) {
        setReviewsError(
          error?.response?.data?.message || "Unable to load reviews right now.",
        );
      } finally {
        setReviewsLoading(false);
      }
    };
    fetchReviews();
  }, []);

  useEffect(() => {
    const main = mainRef.current;

    if (
      !main ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const elements = main.querySelectorAll(
      "[data-scroll-side], [data-scroll-otherside] ,[data-scroll-reveal] ",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    main.classList.add("scroll-effects-ready");
    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      main.classList.remove("scroll-effects-ready");
    };
  }, []);

  return (
    <main ref={mainRef} className="min-h-screen w-full font-roboto bg-white">
      {/* HERO VIDEO BANNER */}
      <section
        data-scroll-otherside
        className="relative w-full h-[420px] md:h-[520px] flex items-center justify-center overflow-hidden"
      >
        <video
          src={video}
          autoPlay
          loop
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60 flex flex-col items-center justify-center text-center px-4">
          <span className="text-xs sm:text-sm uppercase tracking-widest text-white/80 mb-3">
            About Tourismo
          </span>
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold max-w-2xl leading-tight">
            Welcome to the Real View of Your Dream Trips
          </h1>
        </div>
      </section>

      {/* OUR JOURNEY */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-5" data-scroll-otherside>
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Who We Are
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 italic">
            Our Journey
          </h2>
          <p className="text-gray-600 leading-relaxed text-base md:text-lg">
            At Tourismo, we believe travel should be effortless, personal, and
            unforgettable. From serene family vacations and romantic honeymoons
            to thrilling bike expeditions and international getaways, our team
            partners with verified local experts to craft every detail of your
            journey.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div>
              <p className="text-2xl font-bold text-primary">10k+</p>
              <p className="text-xs sm:text-sm text-gray-500">
                Happy Travelers
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">150+</p>
              <p className="text-xs sm:text-sm text-gray-500">Destinations</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">4.9★</p>
              <p className="text-xs sm:text-sm text-gray-500">Average Rating</p>
            </div>
          </div>
        </div>

        <div
          className="h-80 md:h-96 overflow-hidden rounded-2xl shadow-xl"
          data-scroll-side
        >
          <img
            src={bookings}
            alt="Travel bookings and planning"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      </section>

      {/* HAPPY CUSTOMERS GALLERY */}
      <section className="py-16 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-3 text-primary italic">
            Happy Customers
          </h2>
          <p className="text-center text-gray-500 mb-10">
            Real moments shared by our travelers around the world
          </p>

          <div
            className="flex flex-wrap justify-center gap-5"
            data-scroll-reveal
          >
            {customerPhotos.map((img, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl shadow-md hover:shadow-xl p-2.5 w-40 sm:w-44 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="h-40 sm:h-44 overflow-hidden rounded-xl">
                  <img
                    src={img}
                    alt={`Happy customer ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <p className="text-center text-xs sm:text-sm mt-2.5 text-gray-600 font-medium">
                  Happy Memories
                </p>
                <Icons.Heart className="text-red-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP PLACES */}
      <section
        data-scroll-reveal
        className="py-16 md:py-24 px-6 max-w-7xl mx-auto"
      >
        <h2 className="text-3xl font-semibold text-center mb-3 text-primary italic">
          Top Places
        </h2>
        <p className="text-center text-gray-500 mb-12">
          Handpicked destinations loved by our community
        </p>

        {loading ? (
          <Loading />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips.map((data, i) => {
              const badgeType = Array.isArray(data?.triptypes)
                ? data.triptypes[0]
                : data?.triptypes;

              return (
                <div
                  key={data._id || i}
                  className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                      src={data.mainimg || data.images?.[0]}
                      alt={data.tripname || "Trip"}
                    />

                    <FavoriteButton tripId={data._id} placement="right" />
                    {badgeType && (
                      <span
                        className={`absolute top-3 left-3 text-xs font-medium px-3 py-1 rounded-full shadow-sm ${
                          tripColors[badgeType] || "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {badgeType}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
                        {data.tripname}
                      </h3>

                      <div className="flex flex-wrap justify-between items-center gap-2 text-sm text-gray-500">
                        <span>⏳ {data.duration || data.days} Days</span>
                        <span className="bg-primary/15 px-3 py-1 rounded-full text-secondary text-xs font-medium">
                          {[data?.location, data?.country]
                            .filter(Boolean)
                            .join(", ")}
                        </span>
                        <span className="font-bold text-primary">
                          ₹{Number(data.price || 0).toLocaleString("en-IN")}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 line-clamp-3">
                        {data.details}
                      </p>
                    </div>

                    <Link to={`/viewd/${data._id}`} className="block">
                      <button
                        type="button"
                        className="w-full bg-primary text-white font-medium py-2.5 rounded-lg hover:bg-primary/90 transition cursor-pointer"
                      >
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* CUSTOMER REVIEWS CAROUSEL */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto relative px-4">
          <h2 className="text-3xl font-semibold text-center text-primary italic mb-2">
            Customer Reviews
          </h2>
          <p className="text-center text-gray-500 mb-10">
            What our travelers say about their experience
          </p>

          <button
            type="button"
            aria-label="Scroll reviews left"
            onClick={() => scroll("left")}
            className="hidden sm:flex items-center justify-center absolute left-2 top-[58%] -translate-y-1/2 bg-white shadow-md text-primary p-3 rounded-full z-10 hover:bg-primary hover:text-white transition cursor-pointer"
          >
            <Icons.Left />
          </button>

          <button
            type="button"
            aria-label="Scroll reviews right"
            onClick={() => scroll("right")}
            className="hidden sm:flex items-center justify-center absolute right-2 top-[58%] -translate-y-1/2 bg-white shadow-md text-primary p-3 rounded-full z-10 hover:bg-primary hover:text-white transition cursor-pointer"
          >
            <Icons.Right />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto px-2 sm:px-12 pb-4 scroll-smooth scrollbar-hide"
          >
            {reviewsLoading ? (
              <p className="w-full text-center text-gray-500">Loading reviews...</p>
            ) : reviewsError ? (
              <p className="w-full text-center text-red-600" role="alert">
                {reviewsError}
              </p>
            ) : reviews.length ? (
              reviews.map((data) => (
                <article
                  key={data._id}
                  className="min-w-[280px] sm:min-w-[320px] bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-3">
                      <div
                        aria-hidden="true"
                        className="h-12 w-12 rounded-full border-2 border-primary bg-primary/10 text-primary font-semibold flex items-center justify-center"
                      >
                        {data.name?.charAt(0)?.toUpperCase() || "T"}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {data.name}
                        </h3>
                        <time
                          dateTime={data.createdAt}
                          className="text-xs text-gray-500"
                        >
                          {data.createdAt
                            ? new Date(data.createdAt).toLocaleDateString()
                            : ""}
                        </time>
                      </div>
                    </div>

                    <div
                      className="text-amber-400 text-sm mb-2"
                      aria-label={`${data.rating} out of 5 stars`}
                    >
                      {"★".repeat(Number(data.rating) || 0)}
                      {"☆".repeat(5 - (Number(data.rating) || 0))}
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {data.details}
                    </p>
                  </div>
                </article>
              ))
            ) : (
              <p className="w-full text-center text-gray-500">
                No reviews yet. Be the first to share your experience.
              </p>
            )}
          </div>
        </div>
      </section>
      <Feedbackform onSubmit={handleReviewSubmitted} />
    </main>
  );
};

export default About;
