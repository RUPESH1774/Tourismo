import React, { useEffect, useState } from "react";
import Icons from "../Common/icons";
import bgimg from "../assets/travel_hd.webp";
// import ProtectedRoute from "../ProtectedRoute";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";
import Showallmember from "../popup/Showallmember";
import { toast } from "react-toastify";
const Member = () => {
  const { id } = useParams();
  const tripidd = id;
  const useridd = localStorage.getItem("userid");

  const [showall, setshowall] = useState(false);
  const [store, setStore] = useState([]);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();
  useEffect(() => {
    const response = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/gettrips?tripid=${id}`,
        );

        // console.log("all", data.trip);
        setStore(data?.trip);
      } catch (error) {
        console.log(error.message);
      }
    };

    response();
  }, [id]);

  const onsubmit = async (formData) => {
    try {
      const payload = {
        ...formData,
        tripid: id,
      };

      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/addmember`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      console.log("check data", data);

      toast.success(data?.message || "Member added successfully");

      reset();
    } catch (error) {
      console.log(error);

      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };
  const IDENTITY_CONFIG = {
    adhar: {
      maxLength: 12,
      regex: /^[2-9][0-9]{11}$/,
      error: "Aadhaar must be 12 digits and cannot start with 0 or 1",
    },
    pan: {
      maxLength: 10,
      regex: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
      error: "PAN must use the format ABCDE1234F",
    },
    driving: {
      maxLength: 16,
      regex: /^[A-Z]{2}[0-9]{13}$/,
      error:
        "Driving Licence must be 2 letters followed by 13 digits (e.g., MH1220201234567)",
    },
    passport: {
      maxLength: 8,
      regex: /^[A-Z][0-9]{7}$/,
      error: "Passport must be 1 letter followed by 7 digits (e.g., A1234567)",
    },
  };
  const selectedIdentity = watch("identity");
  const currentRule = IDENTITY_CONFIG[selectedIdentity];
  return (
    <div>
      <div
        className="member-page min-h-screen flex items-center justify-center bg-background/20 p-6 bg-center bg-cover font-roboto pt-20"
        style={{ backgroundImage: `url(${bgimg})` }}
      >
        
        <div className="member-card bg-white/50 rounded-2xl shadow-xl w-full max-w-6xl md:flex overflow-hidden">
          <div className="member-trip-panel md:w-1/2 p-6 space-y-4 md:border-r border-primary">
            <h3 className="text-2xl font-semibold text-primary leading-snug">
              {store?.tripname}
            </h3>

            <div className="flex items-center gap-10 text-secondary">
              <Icons.Duration className="text-xl text-primary" />
              <p className="font-medium">{store?.duration} Days</p>
            </div>

            <div className="flex items-center gap-10 text-sm text-secondary mt-2">
              <Icons.Location className="text-xl text-primary" />

              <p className="font-medium">{store?.location}</p>
            </div>

            <div className="flex items-center gap-10 text-sm text-secondary mt-2">
              <p className="text-xl text-primary">₹</p>
              <p className="font-medium"> {store?.price}</p>
            </div>
            <h2 className="text-xl text-primary font-medium">
              Importent Things
            </h2>
            <ul className="list-inside list-disc">
              <li className="text-sm text-secondary max-w-sm">
                Add members if needed, otherwise click{" "}
                <strong className="text-red-700"> "No Member Added"</strong>
              </li>
              <li className="text-sm text-secondary max-w-sm">
                Children below 5 years may be charged 50% of the trip cost.
              </li>
              <li className="text-sm text-secondary max-w-sm">
                Carry a valid government-issued ID proof during the trip.
              </li>
              <li className="text-sm text-secondary max-w-sm">
                Please verify all traveler details before proceeding to payment.
              </li>
              <li className="text-sm text-secondary max-w-sm">
                Travelers are responsible for their personal belongings and
                valuables.
              </li>
              <li className="text-sm text-secondary max-w-sm">
                Arrival and departure timings must be followed to avoid missing
                scheduled activities.
              </li>
            </ul>
          </div>

          {/* RIGHT SECTION */}
          <form
            className="member-form md:w-1/2 p-6 space-y-6"
            action=""
            onSubmit={handleSubmit(onsubmit)}
          >
            <h4 className="text-xl font-semibold text-gray-800">Add Member</h4>

            {/* Input Field */}
            <div className="relative w-full">
              <input
                type="text"
                id="name"
                placeholder=" "
                className="member-field-control peer w-full px-4 pt-6 pb-2 text-sm bg-gray-50 border border-gray-300 rounded-xl shadow-sm 
                focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                {...register("name", {
                  required: "Full name is required",
                  validate: (value) =>
                    value.trim().length > 0 || "Full name is required",
                })}
              />

              <label
                htmlFor="name"
                className="absolute left-4 top-2 text-gray-500 text-sm transition-all
                peer-placeholder-shown:top-4 
                peer-placeholder-shown:text-base 
              peer-placeholder-shown:text-gray-400
                peer-focus:top-2 
                peer-focus:text-sm 
             peer-focus:text-primary
                peer-not-placeholder-shown:top-2 
                peer-not-placeholder-shown:text-sm"
              >
                Full Name
              </label>
              <p className="text-red-500 text-xs mt-1">
                {errors.name?.message}
              </p>
            </div>

            <div className="relative w-full">
              <input
                type="number"
                id="Age"
                placeholder=" "
                min={0}
                // max={120}
                step={1}
                inputMode="numeric"
                className="member-field-control peer w-full px-4 pt-6 pb-2 text-sm bg-gray-50 border border-gray-300 rounded-xl shadow-sm 
                focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                {...register("Age", {
                  valueAsNumber: true,
                  required: "Age is required",
                  validate: (value) =>
                    (Number.isInteger(value) && value >= 0 && value <= 120) ||
                    "Age must be a whole number between 0 and 120",
                })}
              />

              <label
                htmlFor="Age"
                className="absolute left-4 top-2 text-gray-500 text-sm transition-all
                peer-placeholder-shown:top-4 
                peer-placeholder-shown:text-base 
              peer-placeholder-shown:text-gray-400
                peer-focus:top-2 
                peer-focus:text-sm 
             peer-focus:text-primary
                peer-not-placeholder-shown:top-2 
                peer-not-placeholder-shown:text-sm"
              >
                Age
              </label>
              <p className="text-red-500 text-xs mt-1">{errors.Age?.message}</p>
            </div>
            <select
              id="identity"
              className={`member-field-control w-full px-4 py-4 pb-2 text-sm bg-gray-50 border border-gray-300 rounded-xl shadow-sm text-center ${
                !selectedIdentity ? "text-gray-400" : "text-black"
              }`}
              {...register("identity", {
                required: "Select Identity proof is required",
              })}
            >
              <option value="" className="text-gray-300">
                --Select Identity Proof
              </option>
              <option value="adhar">Aadhar Card</option>
              <option value="pan">PAN Card</option>
              <option value="driving">Driving Licence</option>
              <option value="passport">Passport</option>
            </select>
            <p className="text-red-500 text-xs mt-1">
              {errors.identity?.message}
            </p>

            <div className="relative w-full">
              <input
                type="text"
                id="identityNumber"
                placeholder=" "
                inputMode={selectedIdentity === "adhar" ? "numeric" : "text"}
                maxLength={currentRule?.maxLength || 16}
                className="member-field-control peer w-full px-4 pt-6 pb-2 text-sm bg-gray-50 border border-gray-300 rounded-xl shadow-sm uppercase
    focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                {...register("identityNumber", {
                  required: "Identity number is required",
                  validate: (value) => {
                    if (!currentRule)
                      return "Please select an identity proof first";
                    const cleaned = String(value || "")
                      .replace(/[\s-]+/g, "")
                      .toUpperCase();
                    return currentRule.regex.test(cleaned) || currentRule.error;
                  },
                })}
              />

              <label
                htmlFor="identityNumber"
                className="absolute left-4 top-2 text-gray-500 text-sm transition-all
      peer-placeholder-shown:top-4 
      peer-placeholder-shown:text-base 
      peer-placeholder-shown:text-gray-400
      peer-focus:top-2 
      peer-focus:text-sm 
      peer-focus:text-primary
      peer-not-placeholder-shown:top-2 
      peer-not-placeholder-shown:text-sm"
              >
                Identity Proof
              </label>
              <p className="text-red-500 text-xs mt-1">
                {errors.identityNumber?.message}
              </p>
            </div>
            <div className="relative w-full">
              <input
                type="email"
                id="email"
                placeholder=" "
                className="member-field-control peer w-full px-4 pt-6 pb-2 text-sm bg-gray-50 border border-gray-300 rounded-xl shadow-sm 
                focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />

              <label
                htmlFor="email"
                className="absolute left-4 top-2 text-gray-500 text-sm transition-all
          peer-placeholder-shown:top-4 
          peer-placeholder-shown:text-base 
          peer-placeholder-shown:text-gray-400
          peer-focus:top-2 
          peer-focus:text-sm 
          peer-focus:text-primary
          peer-not-placeholder-shown:top-2 
          peer-not-placeholder-shown:text-sm"
              >
                Email
              </label>
              <p className="text-red-500 text-xs mt-1">
                {errors.email?.message}
              </p>
            </div>
            <div className="relative w-full">
              <input
                type="tel"
                id="phonenumber"
                inputMode="numeric"
                maxLength={10}
                placeholder=" "
                className="member-field-control peer w-full px-4 pt-6 pb-2 text-sm bg-gray-50 border border-gray-300 rounded-xl shadow-sm 
    focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                {...register("phonenumber", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[6-9][0-9]{9}$/,
                    message:
                      "Phone number must be 10 digits and start with 6, 7, 8, or 9",
                  },
                })}
              />
              <p className="text-red-500 text-xs mt-1">
                {errors.phonenumber?.message}
              </p>

              <label
                htmlFor="phonenumber"
                className="absolute left-4 top-2 text-gray-500 text-sm transition-all
          peer-placeholder-shown:top-4 
          peer-placeholder-shown:text-base 
          peer-placeholder-shown:text-gray-400
          peer-focus:top-2 
          peer-focus:text-sm 
          peer-focus:text-primary
          peer-not-placeholder-shown:top-2 
          peer-not-placeholder-shown:text-sm"
              >
                Phone Number
              </label>
            </div>
            <button
              type="submit"
              className="member-action-button w-full bg-primary text-white py-3 rounded-xl font-medium hover:opacity-90 transition"
            >
              Add Member
            </button>
            <aside className="flex gap-7">
              <button
                type="button"
                onClick={() => setshowall(true)}
                className="member-action-button w-full bg-primary text-white py-3 rounded-xl font-medium hover:opacity-90 transition"
              >
                Show All Members
              </button>
              <div className="w-full ">
                <Link
                  to={`/alldetail/${useridd}/${tripidd}`}
                  className="member-action-button flex w-full items-center justify-center rounded-xl bg-primary py-3 font-medium text-white transition hover:opacity-90"
                >
                  No Member Required
                </Link>
              </div>
            </aside>
          </form>
        </div>
        {showall && (
          <Showallmember
            tripid={store._id}
            onclose={() => {
              setshowall(false);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default Member;
