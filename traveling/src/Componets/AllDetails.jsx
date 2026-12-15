import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Icons from "../Common/icons";
import Nodatafound from "../Common/Nodatafound";
import Loading from "../Common/Loading";
import { toast } from "react-toastify";
import Booking from "../popup/Booking";
import Yes from "../popup/Yes";

const AllDetails = () => {
  const token = localStorage.getItem("token");
  const { tripid } = useParams();
  const [data, setdatas] = useState([]);
  const [loading, setloading] = useState();
  const [open, setopen] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(null);
  const [pendingPaymentVerification, setPendingPaymentVerification] =
    useState(null);
  const responce = async () => {
    try {
      setloading(true);
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/user/getalldata`,
        {
          params: {
            tripid,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setdatas(data);
    } catch (error) {
      console.error("Unable to load booking details:", error);
      toast.error(
        error?.response?.data?.message || "Unable to load booking details.",
      );
    } finally {
      setloading(false);
    }
  };

  const Deletess = async (memberId) => {
    try {
      const deletedd = await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/user/deletemember/${memberId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      toast.success(deletedd.data.message || "Member deleted Successfully");
      responce();
    } catch (error) {
      console.error("Unable to delete member:", error);
      toast.error(error?.response?.data?.message || "Unable to delete member");
    }
  };
  useEffect(() => {
    responce();
  }, []);
  

  const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(true), {
        once: true,
      });
      existingScript.addEventListener("error", () => resolve(false), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

  const verifyPayment = async (response) => {
    try {
      const { data: result } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/bookings`,
        response,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setPendingPaymentVerification(null);
      setPaymentSuccess({
        amount: result.booking.totalPrice,
        tripName: result.booking.trip.tripname,
        paymentId: result.booking.paymentId,
        orderId: response.razorpay_order_id,
        bookingId: result.booking._id,
        status: result.booking.status,
        paymentStatus: result.booking.paymentStatus,
      });
    } catch (error) {
      setPendingPaymentVerification(response);
      toast.error(
        `${error?.response?.data?.message || "Payment verification is unavailable."} Keep payment ID ${response.razorpay_payment_id} and retry verification; do not pay again.`,
      );
    }
  };

  // const handlePayment = async () => {
  //   const isLoaded = await loadRazorpay();

  //   if (!isLoaded) {
  //     toast.error("Razorpay SDK failed to load");
  //     return;
  //   }

  //   try {
  //     const { data: order } = await axios.post(
  //       `${import.meta.env.VITE_API_URL}/api/user/create-order`,
  //       {
  //         tripId: tripid,
  //         memberIds: data?.members?.map((member) => member._id) || [],
  //       },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       },
  //     );

  //     const options = {
  //       key: order.keyId,
  //       amount: order.order.amount,
  //       currency: order.order.currency,
  //       order_id: order.order.id,

  //       name: "Travel Booking",
  //       description: data?.trip?.tripname,

  //       handler: async function (response) {
  //         setopen(false);
  //         setPendingPaymentVerification(response);
  //         await verifyPayment(response);
  //       },

  //       prefill: {
  //         name: data?.user?.name,
  //         email: data?.user?.email,
  //         contact: data?.user?.phonenumber,
  //       },

  //       theme: {
  //         color: "#0f766e",
  //       },
  //     };

  //     const razorpay = new window.Razorpay(options);

  //     razorpay.on("payment.failed", function () {
  //       toast.error("Payment Failed");
  //     });

  //     razorpay.open();
  //   } catch (error) {
  //     console.error("Unable to initiate payment:", error?.message);
  //     toast.error(
  //       error?.response?.data?.message || "Unable to initiate payment",
  //     );
  //   }
  // };

  // const handlePayment = async () => {
  //   try {
  //     setloading(true);

  //     // Step 1: Load Razorpay SDK
  //     const isLoaded = await loadRazorpay();

  //     if (!isLoaded) {
  //       toast.error("Razorpay SDK failed to load");
  //       return;
  //     }

  //     // Step 2: Create order from backend
  //     const { data: result } = await axios.post(
  //       `${import.meta.env.VITE_API_URL}/api/user/create-order`,
  //       {
  //         tripId: tripid,
  //         memberIds: data?.members?.map((member) => member._id) || [],
  //       },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       },
  //     );

  //     // Step 3: Validate backend response
  //     if (!result?.keyId || !result?.order?.id) {
  //       throw new Error("Invalid Razorpay order response");
  //     }

  //     // Step 4: Configure checkout
  //     const options = {
  //       key: result.keyId,
  //       amount: result.order.amount,
  //       currency: result.order.currency,
  //       order_id: result.order.id,

  //       name: "Travel Booking",
  //       description: data?.trip?.tripname || "Trip Booking",

  //       handler: async function (response) {
  //         setopen(false);
  //         setPendingPaymentVerification(response);
  //         await verifyPayment(response);
  //       },

  //       prefill: {
  //         name: data?.user?.name || "",
  //         email: data?.user?.email || "",
  //         contact: data?.user?.phonenumber || "",
  //       },

  //       theme: {
  //         color: "#0f766e",
  //       },
  //     };

  //     // Step 5: Open Razorpay checkout
  //     const razorpay = new window.Razorpay(options);

  //     razorpay.on("payment.failed", function (response) {
  //       console.error("Razorpay payment failed:", response.error);

  //       toast.error(response.error?.description || "Payment Failed");
  //     });

  //     razorpay.open();
  //   } catch (error) {
  //     console.error("Payment initiation failed:", {
  //       message: error.message,
  //       status: error.response?.status,
  //       response: error.response?.data,
  //     });

  //     toast.error(
  //       error.response?.data?.message ||
  //         error.message ||
  //         "Unable to initiate payment",
  //     );
  //   } finally {
  //     setloading(false);
  //   }
  // };


const handlePayment = async () => {
  try {
    if (!token) {
      toast.error("Please login before booking.");
      return;
    }

    if (!tripid) {
      toast.error("Trip ID is missing.");
      return;
    }

    setloading(true);

    // Step 1: Load Razorpay Checkout
    const isLoaded = await loadRazorpay();

    if (!isLoaded) {
      throw new Error("Razorpay SDK failed to load.");
    }

    // Step 2: Create order through backend
    const { data: result } = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/user/create-order`,
      {
        tripId: tripid,
        memberIds: data?.members?.map((member) => member._id) || [],
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Step 3: Validate order response
    if (!result?.keyId || !result?.order?.id) {
      throw new Error("Invalid Razorpay order response.");
    }

    if (!window.Razorpay) {
      throw new Error("Razorpay Checkout is unavailable.");
    }

    // Step 4: Configure Razorpay
    const options = {
      key: result.keyId,
      amount: result.order.amount,
      currency: result.order.currency,
      order_id: result.order.id,

      name: "Tourismo",
      description: data?.trip?.tripname || "Trip Booking",

      prefill: {
        name: data?.user?.name || "",
        email: data?.user?.email || "",
        contact: data?.user?.phonenumber || "",
      },

      theme: {
        color: "#0f766e",
      },

      handler: async function (response) {
        setopen(false);
        setPendingPaymentVerification(response);

        // Verify payment on backend
        await verifyPayment(response);
      },

      modal: {
        ondismiss: function () {
          toast.info("Payment window closed.");
        },
      },
    };

    // Step 5: Open checkout
    const razorpay = new window.Razorpay(options);

    razorpay.on("payment.failed", function (response) {
      console.error(
        "Razorpay payment failed:",
        response.error
      );

      toast.error(
        response.error?.description || "Payment failed."
      );
    });

    razorpay.open();

  } catch (error) {
    console.error("Payment initiation failed:", {
      message: error.message,
      status: error.response?.status,
      response: error.response?.data,
    });

    toast.error(
      error.response?.data?.message ||
      error.message ||
      "Unable to initiate payment."
    );
  } finally {
    setloading(false);
  }
};


  return (
    <div>
      {loading ? (
        <Loading />
      ) : !data?.trip ? (
        <Nodatafound message={"no detail Found"} />
      ) : (
        <div className="min-h-screen py-10 px-4 font-roboto bg-background ">
          <div className="max-w-7xl mx-auto  pt-10 ">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src={data?.trip?.bgimg}
                alt={data?.trip?.tripname}
                className="w-full h-64 md:h-96 object-cover hover:scale-105 transition-transform duration-300"
              />

              <div className="absolute inset-0 bg-black/50 flex items-end">
                <div className="p-6 text-white">
                  <h1 className="text-3xl md:text-5xl font-bold">
                    {data?.trip?.tripname}
                  </h1>
                  <p className="text-lg mt-2">
                    📍 {data?.trip?.location}, {data?.trip?.country}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mt-8">
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-primary mb-4">
                  Trip Details
                </h2>

                <div className="space-y-3">
                  <p>
                    <span className="font-semibold text-secondary">
                      Trip Name:
                    </span>{" "}
                    {data?.trip?.tripname}
                  </p>
                  <p>
                    <span className="font-semibold text-secondary">
                      Location:
                    </span>{" "}
                    {data?.trip?.location}
                  </p>
                  <p>
                    <span className="font-semibold text-secondary">
                      Country:
                    </span>{" "}
                    {data?.trip?.country}
                  </p>
                  <p>
                    <span className="font-semibold text-secondary">
                      Duration:
                    </span>{" "}
                    {data?.trip?.days} Days / {data?.trip?.nights} Nights
                  </p>
                  <p>
                    <span className="font-semibold text-secondary">Price:</span>{" "}
                    ₹{data?.trip?.price}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-primary mb-4">
                  Booking User
                </h2>

                <div className="space-y-3">
                  <p>
                    <span className="font-semibold text-secondary">Name:</span>{" "}
                    {data?.user?.name}
                  </p>
                  <p>
                    <span className="font-semibold text-secondary">Email:</span>{" "}
                    {data?.user?.email}
                  </p>
                  <p>
                    <span className="font-semibold text-secondary">Phone:</span>{" "}
                    {data?.user?.phonenumber}
                  </p>
                  <p>
                    <span className="font-semibold text-secondary">
                      Gender:
                    </span>{" "}
                    {data?.user?.gender}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pb-3">
              <h2 className="text-3xl font-bold text-center mb-6">
                Travel Members
              </h2>
              {data?.members.length == 0 ? (
                <Nodatafound message={"No Member Added"} />
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data?.members?.map((member) => (
                    <div
                      key={member._id}
                      className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition ease-linear duration-200"
                    >
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => Deletess(member._id)}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50 text-end"
                        >
                          <Icons.Delete className="text-lg" />
                        </button>
                      </div>
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-secondary/50 mx-auto mb-4">
                        <span className="text-2xl font-bold text-secondary">
                          {member?.name?.charAt(0)}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-center">
                        {member?.name}
                      </h3>

                      <div className="mt-4 space-y-2 text-sm text-slate-600">
                        <p>📧 {member?.email}</p>
                        <p>📱 {member?.phonenumber}</p>
                        <p>🪪 {member?.identity}</p>
                        <p>🔢 {member?.identityNumber}</p>
                        <p>🎂 Age: {member?.Age}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="bg-white shadow-lg rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-4">Booking Summary</h2>

              <div className="space-y-3">
                <p>
                  <span className="font-semibold">Price Per Person: </span>₹
                  {data?.trip?.price?.toLocaleString()}
                </p>

                <p>
                  <span className="font-semibold">Total Travelers: </span>
                  {data?.totalTravelers}
                </p>

                <p className="text-xl font-bold text-green-600">
                  Total Amount: ₹{data?.totalPrice?.toLocaleString()}
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row py-5 gap-4 w-full">
              <Link to={`/add-member/${tripid}`} className="flex-1">
                <button className="w-full flex items-center justify-center gap-2  border-2 border-gray-300 text-gray-700 rounded-xl px-6 py-3">
                  <Icons.leftarrow />
                  Back
                </button>
              </Link>

              <button
                onClick={() => setopen(true)}
                disabled={Boolean(pendingPaymentVerification)}
                className="flex-1 w-full bg-primary text-white rounded-xl px-6 py-3"
              >
                {pendingPaymentVerification
                  ? "Payment verification pending"
                  : "Confirm"}
              </button>
            </div>
            {pendingPaymentVerification && (
              <div
                role="status"
                className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
              >
                <p>
                  Your payment was received but is not yet verified. Do not
                  start another payment.
                </p>
                <button
                  type="button"
                  onClick={() => verifyPayment(pendingPaymentVerification)}
                  className="mt-3 rounded-lg bg-amber-800 px-4 py-2 font-semibold text-white hover:bg-amber-900"
                >
                  Retry payment verification
                </button>
              </div>
            )}
            {open && (
              <Booking
                amount={data?.totalPrice}
                handlePayment={handlePayment}
                onclose={() => setopen(false)}
              />
            )}
          </div>
        </div>
      )}
      {paymentSuccess && (
        <Yes {...paymentSuccess} onClose={() => setPaymentSuccess(null)} />
      )}
    </div>
  );
};

export default AllDetails;
