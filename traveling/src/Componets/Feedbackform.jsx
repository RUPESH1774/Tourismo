import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const Feedbackform = ({ onSubmit }) => {
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      rating: "",
      review: "",
    },
  });

  const selectedRating = Number(watch("rating", 0));
  const reviewLength = watch("review", "").length;

  const submitReview = async (formData) => {
    setSubmitError("");
    setSubmitSuccess("");

    const payload = {
      ...formData,
      rating: Number(formData.rating),
    };
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/reviews`,
        payload,
      );
      onSubmit?.(data.reviews);
      setSubmitSuccess("Thank you for sharing your review!");
      reset();
    } catch (error) {
      setSubmitError(
        error?.response?.data?.message ||
          error?.message ||
          "We could not submit your review. Please try again.",
      );
    }
  };

  return (
    <section className="min-h-[70vh] bg-slate-50 px-4 py-12 sm:px-6 md:py-16">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Your feedback matters
          </p>
          <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl">
            Review Tourismo
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Tell us about your experience and help other travelers plan their
            next journey.
          </p>
        </header>

        <form
          onSubmit={handleSubmit(submitReview)}
          className="space-y-6 rounded-2xl bg-white p-6 shadow-lg sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="review-name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Your name
              </label>
              <input
                id="review-name"
                autoComplete="name"
                placeholder="Enter your name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                {...register("name", {
                  required: "Please enter your name.",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters.",
                  },
                })}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600" role="alert">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="review-email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email address
              </label>
              <input
                id="review-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                {...register("email", {
                  required: "Please enter your email address.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address.",
                  },
                })}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="review-phone"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Phone number{" "}
              <span className="font-normal text-gray-400">(optional)</span>
            </label>
            <input
              id="review-phone"
              type="tel"
              autoComplete="tel"
              placeholder="Enter your phone number"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              {...register("phone", {
                pattern: {
                  value: /^[+()\-\s\d]{7,20}$/,
                  message: "Please enter a valid phone number.",
                },
              })}
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600" role="alert">
                {errors.phone.message}
              </p>
            )}
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-gray-700">
              How was your experience?
            </legend>
            <div
              className="flex items-center gap-1"
              role="radiogroup"
              aria-label="Select a star rating"
            >
              {[1, 2, 3, 4, 5].map((rating) => (
                <label key={rating} className="cursor-pointer">
                  <input
                    type="radio"
                    value={rating}
                    aria-label={`${rating} out of 5 stars`}
                    className="peer sr-only"
                    {...register("rating", {
                      required: "Please choose a star rating.",
                    })}
                  />
                  <span
                    className={`rounded-sm text-3xl transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary ${
                      rating <= selectedRating
                        ? "text-amber-400"
                        : "text-gray-300"
                    }`}
                    aria-hidden="true"
                  >
                    ★
                  </span>
                </label>
              ))}
              <span className="ml-2 text-sm text-gray-500">
                {selectedRating
                  ? `${selectedRating} out of 5`
                  : "Select a rating"}
              </span>
            </div>
            {errors.rating && (
              <p className="mt-1 text-sm text-red-600" role="alert">
                {errors.rating.message}
              </p>
            )}
          </fieldset>

          <div>
            <div className="mb-2 flex items-center justify-between gap-4">
              <label
                htmlFor="review-message"
                className="text-sm font-medium text-gray-700"
              >
                Your review
              </label>
              <span className="text-xs text-gray-500">{reviewLength}/1000</span>
            </div>
            <textarea
              id="review-message"
              rows={5}
              maxLength={1000}
              placeholder="What did you enjoy? What could we improve?"
              className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              {...register("review", {
                required: "Please write a review.",
                minLength: {
                  value: 10,
                  message: "Your review must be at least 10 characters.",
                },
                maxLength: {
                  value: 1000,
                  message: "Your review cannot exceed 1000 characters.",
                },
              })}
            />
            {errors.review && (
              <p className="mt-1 text-sm text-red-600" role="alert">
                {errors.review.message}
              </p>
            )}
          </div>

          {submitSuccess && (
            <p className="text-sm text-green-700" role="status">
              {submitSuccess}
            </p>
          )}
          {submitError && (
            <p className="text-sm text-red-600" role="alert">
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isSubmitting ? "Submitting..." : "Submit review"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Feedbackform;
