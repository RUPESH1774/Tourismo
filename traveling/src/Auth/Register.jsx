import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import travelss from "../assets/AllLL&R/travelss.webp";
import travel1 from "../assets/AllLL&R/travel.webp";
import travel2 from "../assets/AllLL&R/6726b2684e37b6001de5ecc7.jpg";
import travel3 from "../assets/About/ladakh.webp";
import travel4 from "../assets/About/ladkh1.webp";
import travel5 from "../assets/About/Nepal1.webp";
import Icons from "../Common/icons";
import logo from "../assets/logos.png";
import validation from "../Validation/register";
import Created from "../popup/Created";

const registerImages = [travelss, travel1, travel2, travel3, travel4, travel5];

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phonenumber, setPhonenumber] = useState("");
  const [gender, setGender] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [dob, setDob] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState(false);
  const [currentImg, setCurrentImg] = useState(0);
  const navi = useNavigate();

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentImg((current) => (current + 1) % registerImages.length);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, []);

  const showPreviousImage = () => {
    setCurrentImg(
      (current) => (current - 1 + registerImages.length) % registerImages.length,
    );
  };

  const showNextImage = () => {
    setCurrentImg((current) => (current + 1) % registerImages.length);
  };

  const registeruser = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await validation.validate(
        {
          name,
          email,
          phonenumber,
          gender,
          address,
          pincode,
          dob,
          password,
        },
        { abortEarly: false },
      );

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/register`,
        {
          name,
          email,
          phonenumber,
          gender,
          address,
          pincode,
          dob,
          password,
        },
      );

      if (res.status === 200 || res.status === 201) {
        localStorage.setItem("token", res.data.token);
        toast.success(res.data.message);
        setPopup(true);
      }
    } catch (error) {
      setPopup(false);

      if (error.inner) {
        error.inner.forEach((err) => {
          toast.error(err.message);
        });
      } else {
        toast.error(error.response?.data?.message || error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full mt-1 px-3.5 py-2.5 text-sm text-secondary bg-white/95 md:bg-gray-50 border border-primary/30 rounded-xl focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/25 outline-none transition";

  const labelClass =
    "block text-xs font-semibold uppercase tracking-wide text-slate-200 md:text-secondary/80";

  return (
    <div className="font-roboto sm:min-h-screen flex items-center justify-center p-2 sm:p-6 bg-slate-100">
      <div className="flex flex-col md:flex-row bg-white shadow-2xl rounded-3xl overflow-hidden max-w-5xl w-full">
        {/* Form Section */}
        <aside className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col justify-center relative">
          {/* Mobile Background Image + Dark Overlay */}
          <div
            className="absolute inset-0 md:hidden bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${registerImages[currentImg]})` }}
          />
          <div className="absolute inset-0 md:hidden bg-black/65 backdrop-blur-[2px]" />

          <div className="w-full max-w-md mx-auto relative z-10">
            <div className="text-center mb-6">
               <img className="h-20 w-fit mx-auto" src={logo} alt="Logo" />
              <h2 className="text-3xl font-bold text-white md:text-secondary tracking-tight">
                Create Account
              </h2>
              <div className="flex items-center justify-center text-slate-200 md:text-secondary/75 mt-1.5 gap-2 text-sm font-medium">
                <Icons.Umbrella className="text-primary" />
                <span>Welcome To Tourismo</span>
                <Icons.Umbrella className="text-primary" />
              </div>
            </div>

            <form className="space-y-4" onSubmit={registeruser}>
              {/* Full Name */}
              <div>
                <label htmlFor="name" className={labelClass}>
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  className={inputClass}
                  type="text"
                  placeholder="Enter Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  className={inputClass}
                  type="email"
                  placeholder="Enter Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Phone & DOB */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="phonenumber" className={labelClass}>
                    Phone Number
                  </label>
                  <input
                    id="phonenumber"
                    name="phonenumber"
                    className={inputClass}
                    type="tel"
                    maxLength={10}
                    placeholder="10-digit number"
                    value={phonenumber}
                    onChange={(e) =>
                      setPhonenumber(e.target.value.replace(/\D/g, ""))
                    }
                  />
                </div>

                <div>
                  <label htmlFor="dob" className={labelClass}>
                    Date of Birth
                  </label>
                  <input
                    id="dob"
                    name="dob"
                    className={inputClass}
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                  />
                </div>
              </div>

              {/* Gender */}
              <div>
                <span className={labelClass}>Gender</span>
                <div className="grid grid-cols-2 gap-3 mt-1.5">
                  {["male", "female"].map((option) => (
                    <label
                      key={option}
                      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-sm font-medium capitalize cursor-pointer transition ${
                        gender === option
                          ? "border-primary bg-primary/15 text-white md:text-primary ring-1 ring-primary"
                          : "border-primary/30 bg-white/90 md:bg-gray-50 text-secondary hover:border-primary/60"
                      }`}
                    >
                      <input
                        type="radio"
                        name="gender"
                        value={option}
                        checked={gender === option}
                        onChange={(e) => setGender(e.target.value)}
                        className="accent-primary"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>

              {/* Address & Pincode */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label htmlFor="address" className={labelClass}>
                    Address
                  </label>
                  <input
                    id="address"
                    name="address"
                    className={inputClass}
                    type="text"
                    placeholder="Enter Full Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="pincode" className={labelClass}>
                    Pincode
                  </label>
                  <input
                    id="pincode"
                    name="pincode"
                    className={inputClass}
                    type="text"
                    placeholder="Pincode"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className={labelClass}>
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    className={`${inputClass} pr-14`}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 mt-0.5 text-xs font-semibold text-primary hover:underline"
                  >
                    {showPassword ? <Icons.Closeye /> : <Icons.openeye />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white font-semibold py-2.5 rounded-xl shadow-md shadow-primary/30 hover:bg-primary/90 active:scale-[0.99] transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Creating Account..." : "Register"}
              </button>
            </form>

            <p className="text-center text-slate-200 md:text-gray-600 text-sm mt-5">
              Already have an account?{" "}
              <button
                type="button"
                className="font-semibold text-buttontext md:text-blue-600 hover:underline"
                onClick={() => navi("/login")}
              >
                Sign in
              </button>
            </p>
          </div>
        </aside>

        {/* Desktop Image Panel */}
        <aside className="hidden md:block md:w-1/2 relative">
          <img
            className="h-full w-full object-cover"
            src={registerImages[currentImg]}
            alt={`Travel destination ${currentImg + 1}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-8 text-white">
            <div className="absolute top-5 right-5 flex gap-2">
              <button
                type="button"
                aria-label="Previous travel image"
                onClick={showPreviousImage}
                className="rounded-full bg-black/40 p-2 hover:bg-black/60 transition"
              >
                <Icons.Left />
              </button>
              <button
                type="button"
                aria-label="Next travel image"
                onClick={showNextImage}
                className="rounded-full bg-black/40 p-2 hover:bg-black/60 transition"
              >
                <Icons.Right />
              </button>
            </div>
            <p className="text-xs uppercase tracking-widest text-white/80 font-semibold">
              Explore the world
            </p>
            <h3 className="text-2xl font-bold mt-1">
              Your next adventure starts with Tourismo.
            </h3>
            <div className="flex gap-2 mt-4" aria-label="Choose travel image">
              {registerImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show travel image ${index + 1}`}
                  aria-current={currentImg === index ? "true" : undefined}
                  onClick={() => setCurrentImg(index)}
                  className={`h-2 rounded-full transition-all ${
                    currentImg === index
                      ? "w-6 bg-white"
                      : "w-2 bg-white/60 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </div>
        </aside>
      </div>

      {popup && <Created onclose={() => setPopup(false)} />}
    </div>
  );
};

export default Register;
