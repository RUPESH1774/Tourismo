import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const NewTrip = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [triptypes, setTripTypes] = useState([]);
  const [highlights, setHighlights] = useState([""]);
  const [itinerary, setItinerary] = useState([""]);
  const [facilities, setFacilities] = useState([""]);
  const [details, setDetails] = useState([""]);
  const [information, setInformatiion] = useState([""]);

  const handleAddField = (setter, state) => {
    setter([...state, ""]);
  };

  const handleChange = (index, value, state, setter) => {
    const updated = [...state];
    updated[index] = value;
    setter(updated);
  };

  const onSubmit = async (data) => {
    const adminid = localStorage.getItem("adminid");

    const formdata = new FormData();

    formdata.append("adminid", adminid);

    // Remove file inputs from payload
    const { mainimg, bgimg, gallery, ...rest } = data;

    formdata.append(
      "payload",
      JSON.stringify({
        ...rest,
        highlights,
        itinerary,
        facilities,
        details,
        information,
      }),
    );

    // Main Image
    if (mainimg?.length > 0) {
      formdata.append("mainimg", mainimg[0]);
    }

    // Background Image
    if (bgimg?.length > 0) {
      formdata.append("bgimg", bgimg[0]);
    }

    // Gallery Images
    if (gallery?.length > 0) {
      Array.from(gallery).forEach((file) => {
        formdata.append("gallery", file);
      });
    }

    // Debug
    // for (let pair of formdata.entries()) {
    //   console.log(pair[0], pair[1]);
    // }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/admin/addtrips`,
        formdata,
      );

      console.log("Response:", response.data);

      toast.success(response.data.message || "Trip created successfully");

      reset();
      setHighlights([""]);
      setItinerary([""]);
      setFacilities([""]);
      setDetails([""]);
      setInformatiion([""]);
    } catch (error) {
      console.error("Error:", error);
      console.error("Response:", error?.response?.data);

      toast.error(
        error?.response?.data?.message || "Error occurred while creating trip",
      );
    }
  };

  return (
    <div className="">
      <h2 className="text-primary font-semibold text-3xl capitalize py-5 font-roboto ">
        Add New Trip
      </h2>
      <form
        className="md:grid grid-cols-1 md:grid-cols-2 gap-6 space-y-5 md:space-y-0 bg-white rounded-md shadow-lg p-5"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* Trip Type */}
        <div>
          <label className="block mb-1 font-medium text-primary">
            Trip Type
          </label>
          <select
            {...register("tripType", {
              required: "Trip Type is required",
            })}
            className="w-full border p-2 rounded-md shadow-md"
          >
            <option value="">-- Select Type Trip --</option>
            <option value="national">National</option>
            <option value="international">International</option>
          </select>
          {errors.tripType && (
            <p className="text-red-500 text-sm">{errors.tripType.message}</p>
          )}
        </div>

        <div>
          <label className="block mb-2 font-medium text-primary">
            Trip Types
          </label>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "Family",
              "Solo",
              "Friends",
              "Honeymoon",
              "Nature",
              "Trekking",
              "Road Trip",
            ].map((type) => (
              <label
                key={type}
                className="flex items-center gap-2 border rounded-lg p-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  value={type}
                  {...register("triptypes")}
                />
                {type}
              </label>
            ))}
          </div>
        </div>
        {errors.triptypes && (
          <p className="text-red-500 text-sm">{errors.triptypes.message}</p>
        )}
        <aside className="">
          <div>
            <label className="block mb-2 font-medium text-primary">
              {" "}
              Select Ride Types
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Car",
                "Bike",
                "Plane",
                "Boat",
                "Train",
                "Bus",
                "Scooter",
                "Campervan",
                "Ferry",
                "Helicopter",
                "Rideshare",
                "Walking",
              ].map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-2 border rounded-lg p-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    value={type}
                    {...register("tripride")}
                  />
                  {type}
                </label>
              ))}
            </div>

            {errors.tripride && (
              <p className="text-red-500 text-sm">{errors.tripride.message}</p>
            )}
          </div>
          {/* Location */}
          <div className="mt-5">
            <label className="block mb-1 font-medium text-primary">
              Trip Name
            </label>
            <input
              type="text"
              placeholder="Enter tripname"
              className="w-full border p-2 rounded-md shadow-md"
              {...register("tripname", {
                required: "tripname is required",
              })}
            />
          </div>
        </aside>
        <div>
          <label className="block mb-1 font-medium text-primary">
            Location
          </label>
          <input
            type="text"
            placeholder="Enter Location"
            className="w-full border p-2 rounded-md shadow-md"
            {...register("location", {
              required: "Location is required",
            })}
          />
        </div>
        {/* State */}
        <div>
          <label className="block mb-1 font-medium text-primary">State</label>
          <input
            type="text"
            placeholder="Enter State"
            className="w-full border p-2 rounded-md shadow-md"
            {...register("state", {
              required: "State is required",
            })}
          />
        </div>

        {/* Country */}
        <div>
          <label className="block mb-1 font-medium text-primary">Country</label>
          <input
            type="text"
            placeholder="Enter Country"
            className="w-full border p-2 rounded-md shadow-md"
            {...register("country", {
              required: "Country is required",
            })}
          />
        </div>

        {/* Duration */}
        <div>
          <label className="block mb-1 font-medium text-primary">
            Duration (Days)
          </label>
          <input
            type="number"
            placeholder="Ex. 3 days"
            className="w-full border p-2 rounded-md shadow-md"
            {...register("duration", {
              required: "Duration is required",
            })}
          />
        </div>

        {/* Days & Nights */}
        <div className="flex gap-3">
          <div className="w-1/2">
            <label className="block mb-1 font-medium text-primary">Days</label>
            <input
              type="number"
              placeholder="Enter Days"
              className="w-full border p-2 rounded-md shadow-md"
              {...register("days", {
                required: "Days is required",
              })}
            />
            {errors.days && (
              <p className="text-red-500 text-sm">{errors.days.message}</p>
            )}
          </div>

          <div className="w-1/2">
            <label className="block mb-1 font-medium text-primary">
              Nights
            </label>
            <input
              type="number"
              placeholder="Enter Nights"
              className="w-full border p-2 rounded-md shadow-md"
              {...register("nights", {
                required: "Nights is required",
              })}
            />
            {errors.nights && (
              <p className="text-red-500 text-sm">{errors.nights.message}</p>
            )}
          </div>
        </div>

        {/* Tour Includes */}
        <div className="col-span-2">
          <label className="block mb-2 font-medium text-primary">
            Tour Includes
          </label>

          <div className="flex flex-wrap gap-4">
            {["Meals", "Hotel", "Transport", "Guide"].map((item) => (
              <label key={item} className="flex items-center gap-2">
                <input
                  name="include"
                  type="checkbox"
                  value={item}
                  {...register("include")}
                />
                {item}
              </label>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="col-span-2">
          <label className="block mb-2 font-medium text-primary">
            Highlights
          </label>

          {highlights.map((item, index) => (
            <input
              key={index}
              value={item}
              onChange={(e) =>
                handleChange(index, e.target.value, highlights, setHighlights)
              }
              className="w-full border p-2 rounded-md shadow-md mb-2"
              placeholder="Enter Highlight"
            />
          ))}

          <button
            type="button"
            onClick={() => handleAddField(setHighlights, highlights)}
            className="text-primary/90"
          >
            + Add More
          </button>
        </div>

        {/* Itinerary */}
        <div className="col-span-2">
          <label className="block mb-2 font-medium text-primary">
            Itinerary (Day-wise)
          </label>

          {itinerary.map((item, index) => (
            <input
              key={index}
              value={item}
              onChange={(e) =>
                handleChange(index, e.target.value, itinerary, setItinerary)
              }
              className="w-full border p-2 rounded-md shadow-md mb-2"
              placeholder={`Day ${index + 1}`}
            />
          ))}

          <button
            type="button"
            onClick={() => handleAddField(setItinerary, itinerary)}
            className="text-primary/90"
          >
            + Add Day
          </button>
        </div>

        {/* Facilities */}
        <div className="col-span-2">
          <label className="block mb-2 font-medium text-primary">
            Facilities
          </label>

          {facilities.map((item, index) => (
            <input
              key={index}
              value={item}
              onChange={(e) =>
                handleChange(index, e.target.value, facilities, setFacilities)
              }
              className="w-full border p-2 rounded-md shadow-md mb-2"
              placeholder="Enter Facility"
            />
          ))}

          <button
            type="button"
            onClick={() => handleAddField(setFacilities, facilities)}
            className="text-primary/90"
          >
            + Add More
          </button>
        </div>
        <div className="col-span-2">
          <label className="block mb-2 font-medium text-primary">
            Tour Details
          </label>

          {details.map((item, index) => (
            <input
              key={index}
              value={item}
              onChange={(e) =>
                handleChange(index, e.target.value, details, setDetails)
              }
              className="w-full border p-2 rounded-md shadow-md mb-2"
              placeholder="Enter  Tour Detail"
            />
          ))}

          <button
            type="button"
            onClick={() => handleAddField(setDetails, details)}
            className="text-primary/90 "
          >
            + Add More
          </button>
        </div>
        <div className="col-span-2">
          <label className="block mb-2 font-medium text-primary">
            Tour Information
          </label>

          {information.map((item, index) => (
            <input
              key={index}
              value={item}
              onChange={(e) =>
                handleChange(
                  index,
                  e.target.value,
                  information,
                  setInformatiion,
                )
              }
              className="w-full border p-2 rounded-md shadow-md mb-2"
              placeholder="Enter Tour Information"
            />
          ))}

          <button
            type="button"
            onClick={() => handleAddField(setInformatiion, information)}
            className="text-primary/90"
          >
            + Add More
          </button>
        </div>

        <div>
          <label htmlFor="img" className="text-primary">
            Upload main Image
          </label>
          <input
            type="file"
            id="mainimg"
            name="mainimg"
            placeholder="upload"
            className="w-full border p-2 rounded-md shadow-md"
            {...register("mainimg", { required: "mainimg is Required" })}
          />
        </div>

        <div>
          <label htmlFor="img" className="text-primary">
            Upload background Image
          </label>
          <input
            type="file"
            id="bgimg"
            name="bgimg"
            placeholder="upload"
            className="w-full border p-2 rounded-md shadow-md"
            {...register("bgimg", { required: "bgimg is Required" })}
          />
        </div>

        <div>
          <label htmlFor="img" className="text-primary">
            Upload Multiple Images
          </label>
          <input
            type="file"
            // id="img"
            // name="img"
            multiple
            accept="image/*"
            className="w-full border p-2 rounded-md shadow-md"
            {...register("gallery", {
              required: "At least one image is required",
            })}
          />
        </div>

        {/* Price */}
        <div>
          <label className="block mb-1 font-medium text-primary">
            Price (₹)
          </label>
          <input
            type="number"
            placeholder="Enter Price"
            className="w-full border p-2 rounded-md shadow-md"
            {...register("price", {
              required: "Price is required",
            })}
          />
        </div>

        {/* Buttons */}
        <div className="col-span-2 flex gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full border border-primary text-primary py-3 rounded-lg font-semibold"
          >
            Clear Form
          </button>

          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold"
          >
            Create Trip
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewTrip;
