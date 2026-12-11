import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const Yes = ({
  onClose,
  tripName,
  amount,
  paymentId,
  orderId,
  bookingId,
  status,
  paymentStatus,
}) => {
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const isConfirmed = status === "confirmed";

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll(
          "button:not([disabled])",
        );
        const firstButton = buttons?.[0];
        const lastButton = buttons?.[buttons.length - 1];

        if (event.shiftKey && document.activeElement === firstButton) {
          event.preventDefault();
          lastButton?.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault();
          firstButton?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-success-title"
        aria-describedby="payment-success-description"
        className="relative w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-2xl sm:p-9"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close payment confirmation"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
          >
            <path d="m18 6-12 12M6 6l12 12" />
          </svg>
        </button>

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="h-9 w-9"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        </div>

        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
          {isConfirmed ? "Booking confirmed" : "Payment authorized"}
        </p>
        <h2
          id="payment-success-title"
          className="text-2xl font-bold text-slate-900 sm:text-3xl"
        >
          {isConfirmed ? "Your trip is booked" : "Your payment is processing"}
        </h2>
        <p
          id="payment-success-description"
          className="mt-3 text-sm leading-6 text-slate-600"
        >
          {isConfirmed
            ? "Your payment was verified and your booking is confirmed. Keep these details for your records."
            : "Your payment was authorized. The booking will remain pending until payment capture is complete."}
        </p>

        <dl className="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4 text-left">
          {tripName && (
            <div className="flex items-start justify-between gap-4">
              <dt className="text-sm text-slate-500">Trip</dt>
              <dd className="text-right text-sm font-semibold text-slate-800">
                {tripName}
              </dd>
            </div>
          )}
          {amount !== undefined && amount !== null && (
            <div className="flex items-start justify-between gap-4">
              <dt className="text-sm text-slate-500">
                {isConfirmed ? "Amount paid" : "Amount authorized"}
              </dt>
              <dd className="text-right text-sm font-semibold text-slate-800">
                ₹{Number(amount).toLocaleString("en-IN")}
              </dd>
            </div>
          )}
          {paymentId && (
            <div className="flex items-start justify-between gap-4">
              <dt className="shrink-0 text-sm text-slate-500">Payment ID</dt>
              <dd className="break-all text-right text-sm font-medium text-slate-800">
                {paymentId}
              </dd>
            </div>
          )}
          {bookingId && (
            <div className="flex items-start justify-between gap-4">
              <dt className="shrink-0 text-sm text-slate-500">Booking ID</dt>
              <dd className="break-all text-right text-sm font-medium text-slate-800">
                {bookingId}
              </dd>
            </div>
          )}
          {orderId && (
            <div className="flex items-start justify-between gap-4">
              <dt className="shrink-0 text-sm text-slate-500">Order ID</dt>
              <dd className="break-all text-right text-sm font-medium text-slate-800">
                {orderId}
              </dd>
            </div>
          )}
          {paymentStatus && (
            <div className="flex items-start justify-between gap-4">
              <dt className="text-sm text-slate-500">Payment status</dt>
              <dd className="text-right text-sm font-medium capitalize text-slate-800">
                {paymentStatus}
              </dd>
            </div>
          )}
        </dl>

        <button
          type="button"
          onClick={onClose}
          className="mt-7 w-full rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Done
        </button>
        <Link
          to="/my_booking"
          onClick={onClose}
          className="mt-3 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          View my bookings
        </Link>
      </section>
    </div>
  );
};

export default Yes;
