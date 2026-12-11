// import React, { useState } from "react";
// import "../App.css";
// import home from "../assets/home2.webp";
// import family from "../assets/all/Family.webp";
// import honey from "../assets/all/Honymoon.webp";
// import nature from "../assets/all/Nature.webp";
// import solo from "../assets/all/Solo.webp";
// import tracking from "../assets/all/Tracking.webp";
// import friend from "../assets/all/Withfriend.webp";
// import International from "../assets/all/International.png";
// import National from "../assets/all/National.png";
// import Bus from "../assets/all/bus.png";
// import Car from "../assets/all/Car.png";
// import Bike from "../assets/all/bike_trip.png";
// import Boat from "../assets/all/boat.png";
// // import Car from "../assets/all/Withfriend.webp";
// // import Car from "../assets/all/Withfriend.webp";
// import Icons from "../Common/icons";
// // import bike from "../assets/types/bike.webp";
// // import flight from "../assets/types/flight.webp";
// // import cruise from "../assets/types/cruise.webp";
// // import train from "../assets/types/Train.webp";
// // import hotel from "../assets/types/hotel.webp";
// // partner
// import bikes from "../assets/partener/bike.webp";
// import bike1 from "../assets/partener/bike1.webp";
// import bike2 from "../assets/partener/bike2.webp";
// import bike3 from "../assets/partener/bike3.webp";
// import cruises from "../assets/partener/cruise.webp";
// import cruise1 from "../assets/partener/cruise1.webp";
// import cruise2 from "../assets/partener/cruise2.webp";

// import flight2 from "../assets/partener/flight2.webp";
// import flight3 from "../assets/partener/flight3.webp";
// import flight4 from "../assets/partener/flight4.webp";
// import flight5 from "../assets/partener/flight5.webp";
// import trains from "../assets/partener/train.webp";

// import how from "../assets/firsthome.svg";
// import howw from "../assets/Secondhome.svg";
// import howww from "../assets/thirdhome.svg";
// import arrow from "../assets/Arrow.svg";
// import arrow2 from "../assets/arrow2.webp";
// import kashmir from "../assets/Kashmir.jpg";
// import west from "../assets/westindia.webp";
// import south from "../assets/southindia.webp";
// import { Link } from "react-router-dom";
// const Home = () => {
//   const destinations = [
//     {
//       image: kashmir,
//       title: "01. NORTH INDIA",
//       subtitle: "INDIAN SUBCONTINENT",
//       description:
//         "North India is a loosely defined region consisting of the northern part of India.",
//     },
//     {
//       image: west,
//       title: "02. WEST INDIA",
//       subtitle: "INDIAN SUBCONTINENT",
//       description:
//         "West India includes Maharashtra, Goa, Gujarat and Rajasthan.",
//     },
//     {
//       image: south,
//       title: "03. SOUTH INDIA",
//       subtitle: "INDIAN SUBCONTINENT",
//       description:
//         "South India is known for beaches, temples and rich culture.",
//     },
//   ];

//   const tripCategories = [
//     { img: family, title: "Family" },
//     { img: solo, title: "Solo" },
//     { img: friend, title: "Friends" },
//     { img: honey, title: "Honeymoon" },
//     { img: nature, title: "Nature" },
//     { img: tracking, title: "Trekking" },

//     { img: National, title: "National" },
//     { img: International, title: "International" },
//     { img: Bike, title: "Bike" },
//     { img: Car, title: "Car" },
//     { img: Bus, title: "Bus" },
//     { img: Boat, title: "Boat" },
//   ];

//   const [current, setCurrent] = useState(0);

//   const nextSlide = () => {
//     setCurrent((prev) => (prev + 1) % destinations.length);
//   };

//   const prevSlide = () => {
//     setCurrent(
//       (prev) => (prev - 1 + destinations.length) % destinations.length,
//     );
//   };
//   return (
//     <div className="w-full">
//       <aside className="min-h-screen  mb-10 space-y-24 font-roboto">
//         <div className=" bgimage flex justify-center items-center h-screen">
//           <h2 className="font-roboto text-6xl text-center font-normal text-white">
//             Welcome <br /> To Tourismo
//           </h2>
//         </div>

//         <div className="flex flex-col lg:justify-evenly lg:flex-row items-center gap-10  mb-10 space-y-24 ">
//           <p className="font-roboto text-base lg:text-lg font-normal lg:w-1/2 text-center lg:text-left">
//             Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magnam
//             doloremque nostrum laboriosam quis natus cumque aspernatur mollitia
//             in delectus officiis debitis ipsum est nemo dolorem, eos ducimus.
//             Ipsa, tempora voluptatem provident dolores quam a quae, iure autem
//             inventore corporis est dignissimos assumenda fugit pariatur saepe
//             placeat hic perspiciatis deleniti facere? Aliquid expedita nam
//             accusantium possimus nisi minima at ad quidem, sit soluta odit
//             perspiciattate aspernatur nulla nam voluptates inventore, mollitia
//             ipsa? Voluptates quam culpa labore animi soluta, tempore id cum
//             eveniet saepe recusandae autem dolore unde eos quod facilis ducimus
//             repellendus sit rem. Modi dolores omnis, fugit totam laboriosam
//             commodi deserunt ipsam quia neque, officiis obcaecati! Fugiat
//             dolores quam, vitae sed architecto numquam itaque voluptatem
//             eligendi harum sapiente? Enim assumenda debitis dolor cumque, quas
//             perferendis, in libero culpa consectetur magnam impedit id ex
//             praesentium facilis blanditiis rem ad. Soluta, praesentium in
//             consequuntur unde voluptatibus quo!
//           </p>
//           <img
//             className="w-full max-w-md lg:w-1/2 rounded-2xl shadow-md"
//             src={home}
//             alt=""
//           />
//         </div>
//         <div className="pt-16 overflow-hidden px-6 mb-10  space-y-24">
//           <h2 className="text-3xl font-semibold text-center mb-10 text-primary font-roboto italic">
//             Our Partner
//           </h2>

//           <div className="flex w-max animate-[scroll_40s_linear_infinite] gap-16 items-center">
//             {/* duplicate images for smooth loop */}
//             {[
//               bikes,
//               bike1,
//               bike2,
//               bike3,
//               cruises,
//               cruise2,
//               cruise1,
//               flight2,
//               flight3,
//               flight4,
//               flight5,
//               trains,
//               bikes,
//               bike1,
//               bike2,
//               bike3,
//               cruises,
//               cruise2,
//               cruise1,
//             ].map((img, i) => (
//               <img key={i} src={img} className="h-40" />
//             ))}
//           </div>
//         </div>
//         <div className="pt-16 px-5 mb-10  space-y-24">
//           <h2 className="text-center font-semibold font-roboto text-3xl flex justify-center gap-7 mb-10">
//             <Icons.Umbrella className="text-green-800" />

//             <span className="text-3xl font-semibold text-center mb-10 text-secondary/70 font-roboto italic">
//               Explore destinations by theme{" "}
//             </span>
//             <Icons.Umbrella className="text-green-800" />
//           </h2>
//           <div className="flex flex-wrap justify-center gap-6 md:gap-8 p-6 mt-10">
//             {tripCategories.map((item) => (
//               <Link
//                 key={item.title}
//                 to={`/trips/${encodeURIComponent(item.title)}`}
//                 className="flex flex-col items-center group cursor-pointer"
//               >
//                 <div
//                   className="w-28 h-28 md:w-48 md:h-48 rounded-full overflow-hidden border-2 border-primary/40 shadow-md
//           transition-all duration-300 ease-in-out
//           group-hover:-translate-y-2 group-hover:ring-4 group-hover:ring-primary group-hover:shadow-2xl"
//                 >
//                   <img
//                     src={item.img}
//                     alt={item.title}
//                     className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
//                   />
//                 </div>

//                 <h2 className="mt-3 font-roboto text-sm md:text-xl font-semibold text-gray-700 transition-colors duration-300 ease-in-out group-hover:text-primary">
//                   {item.title}
//                 </h2>
//               </Link>
//             ))}
//           </div>
//         </div>

//         <section className="lg:block hidden relative w-full min-h-screen overflow-hidden">
//           {/* LEFT IMAGE */}
//           <div className="absolute top-0 left-0 w-1/2 h-full">
//             <img
//               src={destinations[current].image}
//               alt=""
//               className="w-full h-full object-cover"
//             />
//           </div>

//           {/* SLANT LINE */}
//           <div className="absolute top-0 left-[48%] w-12 h-full bg-white/90 transform skew-x-[-5.6deg] z-10"></div>

//           {/* RIGHT CONTENT */}
//           <div className="absolute top-0 right-0 w-1/2 h-full bg-black text-white flex items-center">
//             <div className="max-w-xl ml-32">
//               <h2 className="text-primary text-2xl font-bold mb-3">
//                 {destinations[current].subtitle}
//               </h2>

//               <h3 className="text-3xl font-bold mb-4">
//                 {destinations[current].title}
//               </h3>

//               <p className="text-gray-300 leading-relaxed mb-6">
//                 {destinations[current].description}
//               </p>

//               <button className="bg-primary text-white px-6 py-2 rounded">
//                 Know More
//               </button>
//             </div>
//           </div>

//           {/* ARROWS */}
//           <div className="absolute bottom-10 left-2/3 -translate-x-1/2 flex gap-4 z-20">
//             <button
//               onClick={prevSlide}
//               className="bg-white text-black px-4 py-2 rounded"
//             >
//               ◀
//             </button>

//             <button
//               onClick={nextSlide}
//               className="bg-white text-black px-4 py-2 rounded"
//             >
//               ▶
//             </button>
//           </div>
//         </section>

//         <section className="py-10 px-5">
//           <h2 className="text-3xl font-semibold text-center text-primary font-roboto italic">
//             How to Join us
//           </h2>
//           <p className="text-center font-roboto py-4 text-slate-700 text-lg">
//             in 3 Simple Steps
//           </p>
//           <div className="flex flex-col lg:flex-row items-center justify-center w-full">
//             <div>
//               <img className="h-full " src={howw} alt="" />
//               <h4 className="text-xl font-semibold font-roboto text-primary/80 py-2">
//                 Select your package{" "}
//               </h4>

//               <span className="font-normal text-slate-600 font-roboto">
//                 {" "}
//                 & tell us your preferences
//               </span>
//             </div>
//             <img className="lg:h-12 hidden lg:block" src={arrow} alt="" />
//             <img className="h-32 block lg:hidden" src={arrow2} alt="" />
//             <div>
//               <img className="h-full " src={howww} alt="" />
//               <h4 className="text-xl font-semibold font-roboto text-primary/80 py-2">
//                 Get multiple free quotes
//               </h4>
//               <span className="font-normal text-slate-600 font-roboto">
//                 from verified travel experts
//               </span>
//             </div>
//             <img className="lg:h-12 hidden lg:block" src={arrow} alt="" />
//             <img
//               className="h-32 block lg:hidden text-center"
//               src={arrow2}
//               alt=""
//             />

//             <div>
//               <img className="h-full" src={how} alt="" />
//               <h4 className="text-xl font-semibold font-roboto text-primary/80 py-2">
//                 Customize & book
//               </h4>
//               <p className="font-normal text-slate-600 font-roboto">
//                 a perfect holiday experience
//               </p>
//             </div>
//           </div>
//         </section>
//       </aside>
//     </div>
//   );
// };

// export default Home;
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../App.css";

import home from "../assets/home2.webp";
import family from "../assets/all/Family.webp";
import honey from "../assets/all/Honymoon.webp";
import nature from "../assets/all/Nature.webp";
import solo from "../assets/all/Solo.webp";
import tracking from "../assets/all/Tracking.webp";
import friend from "../assets/all/Withfriend.webp";
import International from "../assets/all/International.png";
import National from "../assets/all/National.png";
import Bus from "../assets/all/bus.png";
import Car from "../assets/all/Car.png";
import Bike from "../assets/all/bike_trip.png";
import Boat from "../assets/all/boat.png";
import Icons from "../Common/icons";

// Partner logos
import bikes from "../assets/partener/bike.webp";
import bike1 from "../assets/partener/bike1.webp";
import bike2 from "../assets/partener/bike2.webp";
import bike3 from "../assets/partener/bike3.webp";
import cruises from "../assets/partener/cruise.webp";
import cruise1 from "../assets/partener/cruise1.webp";
import cruise2 from "../assets/partener/cruise2.webp";
import flight2 from "../assets/partener/flight2.webp";
import flight3 from "../assets/partener/flight3.webp";
import flight4 from "../assets/partener/flight4.webp";
import flight5 from "../assets/partener/flight5.webp";
import trains from "../assets/partener/train.webp";

import how from "../assets/firsthome.svg";
import howw from "../assets/Secondhome.svg";
import howww from "../assets/thirdhome.svg";
import arrow from "../assets/Arrow.svg";
import arrow2 from "../assets/arrow2.webp";
import kashmir from "../assets/Kashmir.jpg";
import west from "../assets/westindia.webp";
import south from "../assets/southindia.webp";

const destinations = [
  {
    image: kashmir,
    title: "01. NORTH INDIA",
    subtitle: "INDIAN SUBCONTINENT",
    description:
      "North India offers snow-capped Himalayas, vibrant heritage cities, and unforgettable mountain road trips.",
    slug: "National",
  },
  {
    image: west,
    title: "02. WEST INDIA",
    subtitle: "INDIAN SUBCONTINENT",
    description:
      "West India blends royal palaces, golden deserts, and scenic coastlines across Maharashtra, Goa, Gujarat, and Rajasthan.",
    slug: "National",
  },
  {
    image: south,
    title: "03. SOUTH INDIA",
    subtitle: "INDIAN SUBCONTINENT",
    description:
      "South India is known for serene backwaters, lush tea hills, ancient temples, and rich coastal culture.",
    slug: "National",
  },
];

// const tripCategories = [
//   { img: family, title: "Family" },
//   { img: solo, title: "Solo" },
//   { img: friend, title: "Friends" },
//   { img: honey, title: "Honeymoon" },
//   { img: nature, title: "Nature" },
//   { img: tracking, title: "Trekking" },
//   { img: National, title: "National" },
//   { img: International, title: "International" },
//   { img: Bike, title: "Bike" },
//   { img: Car, title: "Car" },
//   { img: Bus, title: "Bus" },
//   { img: Boat, title: "Boat" },
// ];

const tripCategories = [
  { title: "Family", img: family },
  { title: "Solo", img: solo },
  { title: "Friends", img: friend },
  { title: "Honeymoon", img: honey },
  { title: "Nature", img: nature },
  { title: "Trekking", img: tracking },
  { title: "National", img: National, imgScale: "scale-[1.65]" },
  { title: "International", img: International, imgScale: "scale-[1.65]" },
  { title: "Bike", img: Bike, imgScale: "scale-[1.65]" },
  { title: "Car", img: Car },
  { title: "Bus", img: Bus, imgScale: "scale-[1.65]" },
  { title: "Boat", img: Boat, imgScale: "scale-[1.65]" },
];
const partners = [
  bikes,
  bike1,
  bike2,
  bike3,
  cruises,
  cruise2,
  cruise1,
  flight2,
  flight3,
  flight4,
  flight5,
  trains,
];

const steps = [
  {
    step: "01",
    img: howw,
    title: "Select your package",
    description: "& tell us your preferences",
  },
  {
    step: "02",
    img: howww,
    title: "Get multiple free quotes",
    description: "from verified travel experts",
  },
  {
    step: "03",
    img: how,
    title: "Customize & book",
    description: "a perfect holiday experience",
  },
];

const Home = () => {
  const [current, setCurrent] = useState(0);
  const [heroBanners, setHeroBanners] = useState([]);
  const [heroCurrent, setHeroCurrent] = useState(0);
  const mainRef = useRef(null);

  useEffect(() => {
    const main = mainRef.current;

    if (
      !main ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const elements = main.querySelectorAll("[data-scroll-reveal]");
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

  useEffect(() => {
    const controller = new AbortController();

    const fetchHeroBanners = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/hero-banners`,
          { signal: controller.signal },
        );

        if (!Array.isArray(data?.banners)) {
          throw new Error("The home banner response did not contain a valid list.");
        }

        setHeroBanners(data.banners);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Unable to load home hero banners:", error);
        }
      }
    };

    fetchHeroBanners();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (
      heroBanners.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setHeroCurrent((index) => (index + 1) % heroBanners.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [heroBanners.length]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % destinations.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + destinations.length) % destinations.length,
    );
  };

  const showPreviousHero = () => {
    setHeroCurrent((index) => (index - 1 + heroBanners.length) % heroBanners.length);
  };

  const showNextHero = () => {
    setHeroCurrent((index) => (index + 1) % heroBanners.length);
  };

  return (
    <main ref={mainRef} className="w-full min-h-screen font-roboto">
      {/* HERO SECTION */}
      <section className="relative bgimage flex flex-col justify-center items-center h-screen px-6 text-center">
        {heroBanners[heroCurrent] && (
          <img
            key={heroBanners[heroCurrent]._id}
            src={heroBanners[heroCurrent].image}
            alt={heroBanners[heroCurrent].altText || "Tourismo travel destination"}
            className="home-hero-slide absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 max-w-3xl space-y-6" data-scroll-reveal>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-tight">
            Welcome <br /> To Tourismo
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-xl mx-auto">
            Discover curated national, international, and adventure trips
            tailored to your travel style.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href="#themes"
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-7 py-3 rounded-full shadow-lg transition-transform duration-300 hover:-translate-y-0.5"
            >
              Explore Trips
            </a>
            <Link
              to="/trips/International"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-semibold px-7 py-3 rounded-full border border-white/40 transition-colors"
            >
              International Tours
            </Link>
          </div>
        </div>
        {heroBanners.length > 1 && (
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full bg-black/30 px-3 py-2 backdrop-blur-sm">
            <button
              type="button"
              onClick={showPreviousHero}
              aria-label="Show previous hero image"
              className="flex h-8 w-8 items-center justify-center rounded-full text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <div className="flex items-center gap-2">
              {heroBanners.map((banner, index) => (
                <button
                  key={banner._id}
                  type="button"
                  onClick={() => setHeroCurrent(index)}
                  aria-label={`Show hero image ${index + 1}`}
                  aria-pressed={heroCurrent === index}
                  className={`h-2.5 rounded-full transition-all ${
                    heroCurrent === index
                      ? "w-7 bg-white"
                      : "w-2.5 bg-white/55 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={showNextHero}
              aria-label="Show next hero image"
              className="flex h-8 w-8 items-center justify-center rounded-full text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        )}
      </section>

      {/* ABOUT / INTRO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div
          className="lg:w-1/2 space-y-6 text-center lg:text-left"
          data-scroll-reveal
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Why Travel With Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Every journey crafted around you
          </h2>
          <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
            Whether you are planning a peaceful family getaway, a thrilling
            mountain bike expedition, or an international honeymoon, Tourismo
            connects you with verified travel experts to build seamless,
            unforgettable itineraries.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary">
                500+
              </p>
              <p className="text-xs md:text-sm text-gray-500">Curated Trips</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary">
                100%
              </p>
              <p className="text-xs md:text-sm text-gray-500">
                Verified Experts
              </p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-bold text-primary">
                24/7
              </p>
              <p className="text-xs md:text-sm text-gray-500">Trip Support</p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-md lg:w-1/2" data-scroll-reveal>
          <img
            className="w-full rounded-2xl shadow-lg object-cover"
            src={home}
            alt="Travelers exploring scenic destination"
          />
        </div>
      </section>

      {/* PARTNER MARQUEE */}
      <section className="py-14 overflow-hidden px-6 bg-slate-50">
        <h2
          className="text-3xl font-semibold text-center mb-10 text-primary italic"
          data-scroll-reveal
        >
          Our Partners
        </h2>

        <div
          className="flex w-max animate-[scroll_40s_linear_infinite] hover:[animation-play-state:paused] gap-12 md:gap-16 items-center"
          data-scroll-reveal
        >
          {[...partners, ...partners].map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Travel partner ${(i % partners.length) + 1}`}
              className="h-20 md:h-28 w-auto object-contain opacity-85 hover:opacity-100 transition-opacity"
            />
          ))}
        </div>
      </section>

      {/* EXPLORE BY THEME */}
      <section id="themes" className="py-16 md:py-24 px-5 max-w-7xl mx-auto">
        <h2
          className="text-center font-semibold text-2xl md:text-3xl flex items-center justify-center gap-4 md:gap-7 mb-12"
          data-scroll-reveal
        >
          <Icons.Umbrella className="text-green-800 shrink-0" />
          <span className="text-secondary/70 italic">
            Explore destinations by theme
          </span>
          <Icons.Umbrella className="text-green-800 shrink-0" />
        </h2>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {tripCategories.map((item, index) => (
            <Link
              key={item.title}
              to={`/trips/${encodeURIComponent(item.title)}`}
              className="flex flex-col items-center group cursor-pointer"
              data-scroll-reveal
              style={{ transitionDelay: `${(index % 6) * 70}ms` }}
            >
              <div
                className="w-28 h-28 md:w-44 md:h-44 rounded-full overflow-hidden border-2 border-primary/40 shadow-md
          transition-all duration-300 ease-in-out
          group-hover:-translate-y-2 group-hover:ring-4 group-hover:ring-primary group-hover:shadow-2xl"
              >
                {/* Wrapper handles hover zoom so it doesn't conflict with the base crop scale */}
                <div className="w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-110">
                  <img
                    src={item.img}
                    alt={item.title}
                    className={`w-full h-full object-cover ${item.imgScale ?? "scale-105"}`}
                  />
                </div>
              </div>

              <h3 className="mt-3 text-sm md:text-xl font-semibold text-gray-700 transition-colors duration-300 ease-in-out group-hover:text-primary">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* DESTINATIONS SLIDER (Responsive on all screens) */}
      <section className="relative w-full lg:min-h-[600px] overflow-hidden bg-black text-white">
        <div className="flex flex-col lg:block lg:h-[600px]">
          {/* LEFT / TOP IMAGE */}
          <div
            className="w-full h-72 sm:h-96 lg:absolute lg:top-0 lg:left-0 lg:w-1/2 lg:h-full"
            data-scroll-reveal
          >
            <img
              src={destinations[current].image}
              alt={destinations[current].title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* DIAGONAL DIVIDER (Desktop only) */}
          <div className="hidden lg:block absolute top-0 left-[48%] w-12 h-full bg-white/90 transform skew-x-[-5.6deg] z-10" />

          {/* RIGHT / BOTTOM CONTENT */}
          <div className="w-full lg:absolute lg:top-0 lg:right-0 lg:w-1/2 lg:h-full bg-black flex items-center px-6 py-12 lg:px-16">
            <div className="max-w-xl lg:ml-16 space-y-4" data-scroll-reveal>
              <h2 className="text-primary text-lg md:text-2xl font-bold">
                {destinations[current].subtitle}
              </h2>
              <h3 className="text-2xl md:text-3xl font-bold">
                {destinations[current].title}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {destinations[current].description}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={`/trips/${encodeURIComponent(destinations[current].slug)}`}
                  className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
                >
                  Know More
                </Link>

                {/* CONTROLS + DOTS */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous destination"
                    className="bg-white/90 hover:bg-white text-black px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    ◀
                  </button>
                  <div className="flex gap-1.5">
                    {destinations.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Go to slide ${idx + 1}`}
                        onClick={() => setCurrent(idx)}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          idx === current
                            ? "w-6 bg-primary"
                            : "w-2.5 bg-white/40"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next destination"
                    className="bg-white/90 hover:bg-white text-black px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    ▶
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO JOIN US */}
      <section className="py-16 md:py-24 px-5  mx-auto">
        <h2
          className="text-3xl font-semibold text-center text-primary italic"
          data-scroll-reveal
        >
          How to Join us
        </h2>
        <p
          className="text-center pt-2 pb-12 text-slate-600 text-lg"
          data-scroll-reveal
        >
          in 3 Simple Steps
        </p>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-4">
          {steps.map((item, idx) => (
            <React.Fragment key={item.step}>
              <div
                className="flex flex-col items-center text-center max-w-xs p-6 rounded-2xl bg-white shadow-sm border border-slate-100"
                data-scroll-reveal
                style={{ transitionDelay: `${idx * 120}ms` }}
              >
                <span className="text-xs font-bold tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
                  STEP {item.step}
                </span>
                <img
                  className="h-32 md:h-40 w-auto object-contain mb-4"
                  src={item.img}
                  alt={item.title}
                />
                <h3 className="text-xl font-semibold text-primary/90 pb-1">
                  {item.title}
                </h3>
                <p className="font-normal text-slate-600">{item.description}</p>
              </div>

              {idx < steps.length - 1 && (
                <>
                  <img
                    className="h-10 hidden lg:block shrink-0"
                    src={arrow}
                    alt=""
                  />
                  <img
                    className="h-20 block lg:hidden shrink-0"
                    src={arrow2}
                    alt=""
                  />
                </>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
