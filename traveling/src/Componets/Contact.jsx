import React from "react";
import Icons from "../Common/icons";
import contact from "../assets/contactus.webp";
import axios from "axios";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const messageValue = watch("message", "");

  const onSubmit = async (formData) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/help`,
        formData
      );
      toast.success(res.data.message || "Message sent successfully!");
      reset();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <section
      className="font-roboto min-h-screen bg-cover bg-center relative py-20 px-4 sm:px-8"
      style={{ backgroundImage: `url(${contact})` }}
    >
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* HEADER */}
        <header className="text-center mb-12">
          <h1 className="font-semibold text-3xl md:text-4xl text-buttontext mb-4">
            Contact Us
          </h1>
          <p className="mx-auto text-buttontext/90 max-w-2xl leading-relaxed text-sm sm:text-base">
            Have a dream destination in mind or need help planning your next
            trip? Reach out to our travel experts for custom itineraries, group
            bookings, and 24/7 support.
          </p>
        </header>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* LEFT: CONTACT INFO */}
          <div className="space-y-6 text-buttontext">
            <div className="flex items-center gap-4">
              <Icons.Location className="shrink-0 text-primary bg-buttontext text-5xl p-3 rounded-full shadow-md" />
              <div>
                <h2 className="font-semibold text-lg">Our Office</h2>
                <p className="text-sm sm:text-base text-buttontext/85 max-w-sm">
                  Travel World Company, Near Chetana Height, Opp. Hanuman Temple
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Icons.Email className="shrink-0 text-primary bg-buttontext text-5xl p-3 rounded-full shadow-md" />
              <div>
                <h2 className="font-semibold text-lg">Email Us</h2>
                <a
                  href="mailto:travel.allworld@gmail.com"
                  className="text-sm sm:text-base text-buttontext/85 hover:underline"
                >
                  travel.allworld@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Icons.Phone className="shrink-0 text-primary bg-buttontext text-5xl p-3 rounded-full shadow-md" />
              <div>
                <h2 className="font-semibold text-lg">Call Us</h2>
                <a
                  href="tel:+918767567770"
                  className="text-sm sm:text-base text-buttontext/85 hover:underline"
                >
                  +91 87675 67770
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: CONTACT FORM */}
          <div className="flex justify-center">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-md"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Send a Message
              </h2>

              <div className="mb-4">
                <label htmlFor="name" className="font-medium text-sm text-gray-700">
                  Enter Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border-2 mt-1.5 p-2.5 rounded-md shadow-sm border-primary/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label htmlFor="email" className="font-medium text-sm text-gray-700">
                  Enter Your Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border-2 mt-1.5 p-2.5 rounded-md shadow-sm border-primary/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: "Enter a valid email address",
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label htmlFor="number" className="font-medium text-sm text-gray-700">
                  Enter Your Phone Number
                </label>
                <input
                  id="number"
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full border-2 mt-1.5 p-2.5 rounded-md shadow-sm border-primary/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  {...register("number", {
                    required: "Phone number is required",
                    minLength: {
                      value: 10,
                      message: "Enter at least 10 digits",
                    },
                  })}
                />
                {errors.number && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.number.message}
                  </p>
                )}
              </div>

              <div className="mb-5">
                <div className="flex justify-between items-center">
                  <label htmlFor="message" className="font-medium text-sm text-gray-700">
                    Enter Your Message
                  </label>
                  <span className="text-xs text-gray-400">
                    {messageValue.length}/200
                  </span>
                </div>
                <textarea
                  id="message"
                  rows={3}
                  maxLength={200}
                  placeholder="Tell us about your trip..."
                  className="w-full border-2 mt-1.5 p-2.5 rounded-md shadow-sm border-primary/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                  {...register("message", { required: "Message is required" })}
                />
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-white font-medium py-2.5 rounded-md hover:bg-primary/90 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;