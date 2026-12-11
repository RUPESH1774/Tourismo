import React, { useEffect, useState } from "react";
import profile from "../assets/Account/profile.png";
import girls from "../assets/Account/woman.png";
import Icons from "../Common/icons";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { UserRound } from "lucide-react";
// import { toast } from "react-hot-toast";
import background from "../assets/Account/background2.png";
import logo from "../assets/logos.png";
const Account = () => {
  const [edit, setedit] = useState(false);
  const [buttonedit, setbuttonedit] = useState(true);
  const [showedit, setshowedit] = useState(false);
  const navi = useNavigate();
  const [change, setChange] = useState(false);
  const [phoneDraft, setPhoneDraft] = useState("");
  const [profileError, setProfileError] = useState("");
  const [profileLoading, setProfileLoading] = useState(true);

  const [user, setuserdata] = useState({
    name: "",
    email: "",
    number: "",
    address: "",
    gender: "",
  });
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    const controller = new AbortController();
    const fetchProfile = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/user/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          },
        );

        if (!data?.users) {
          throw new Error("The profile response did not contain user details.");
        }

        setuserdata(data.users);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Error fetching profile:", error);
          setProfileError(
            error?.response?.data?.message ||
              error.message ||
              "Unable to load your profile.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setProfileLoading(false);
        }
      }
    };

    fetchProfile();
    return () => controller.abort();
  }, [token]);

  const gender =
    typeof user?.gender === "string" ? user.gender.trim().toLowerCase() : "";
  const profileImage =
    gender === "female" ? girls : gender === "male" ? profile : null;
  const profileImageAlt = `${gender} profile icon`;

  const logout = () => {
    localStorage.removeItem("token");
    navi("/login");
  };
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center font-roboto ">
        <div className="bg-white shadow-lg rounded-2xl p-8 text-center space-y-5 ">
          <h2 className="text-2xl font-semibold text-primary">
            Please Login First
          </h2>

          <p className="text-gray-500">Login or Signup to view your profile</p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navi("/login")}
              className="px-5 py-2 rounded-lg bg-primary text-white hover:bg-primary/90"
            >
              Login
            </button>

            <button
              onClick={() => navi("/register")}
              className="px-5 py-2 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white"
            >
              Signup
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    // <div
    //   className="font-roboto min-h-screen w-full flex  items-center justify-center py-20 bg-gradient-to-r from-black/10 to-black/30 bg-clip-text text-transparent"
    //   style={{
    //     backgroundImage: `url(${background})`,
    //     backgroundSize: "cover",
    //     backgroundPosition: "center",

    //   }}
    // >
    <div
      className="flex min-h-screen w-full justify-center bg-cover bg-center py-12 font-roboto shadow-lg shadow-black sm:py-16 lg:py-20"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.225), rgba(0, 0, 0, 0.45)), url(${background})`,
      }}
    >
      <div className="flex w-full max-w-7xl flex-col items-center justify-between gap-8 px-4 sm:px-8 lg:flex-row lg:items-start lg:px-10">
        <aside className="flex w-full justify-center lg:justify-between ">
          <img src={logo} alt="Tourismo travel website logo" className="" />
          
        </aside>
        <div className="w-full max-w-xl rounded-2xl bg-slate-50/20 shadow-lg">
          <form className="p-5 space-y-6 " action="">
            <button
              onClick={logout}
              className="text-secondary border border-button px-3 py-2 rounded-lg hover:bg-button/90 hover:text-buttontext/80 transition ease-linear duration-200"
            >
              <aside className="flex items-center gap-2">
                <Icons.Logout className="inline-block" />
                <span className="text-base font-medium capitalize">
                  {" "}
                  Logout
                </span>
              </aside>
            </button>

            <h2 className="text-center font-roboto bg-gradient-to-r from-black/40 via-slate-50 to-slate-600 bg-clip-text text-transparent  text-2xl">
              My Profile
            </h2>
            {/* Profile Image */}
            <div className="flex justify-center">
              <div className="relative">
                {profileLoading ? (
                  <div
                    aria-label="Loading profile"
                    className="h-32 w-32 rounded-full bg-gray-200 animate-pulse"
                  />
                ) : profileImage ? (
                  <img
                    className="rounded-full h-32 w-32 object-cover border-4 border-primary/30"
                    src={profileImage}
                    alt={profileImageAlt}
                  />
                ) : (
                  <div
                    aria-label="Default profile icon"
                    className="h-32 w-32 rounded-full border-4 border-primary/30 bg-slate-100 flex items-center justify-center"
                  >
                    <UserRound className="h-16 w-16 text-slate-500" />
                  </div>
                )}
                {showedit && (
                  <button
                    onClick={() => {}}
                    className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full text-xs shadow-md hover:bg-primary/90"
                  >
                    <Icons.Correct className="h-4 w-4" />
                  </button>
                )}
                {buttonedit && (
                  <button
                    onClick={() => {
                      setedit(true);
                      setshowedit(true);
                      setbuttonedit(false);
                    }}
                    className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full text-xs shadow-md hover:bg-primary/90"
                  >
                    Edit
                  </button>
                )}
              </div>
            </div>
            {profileError && (
              <p role="alert" className="text-center text-sm text-red-600">
                {profileError}
              </p>
            )}
            <aside className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-white shadow-md rounded-xl p-4 text-center border hover:shadow-lg transition">
                <p className="text-sm text-gray-500">Completed Trip</p>
                <span className="text-2xl font-semibold text-green-600">0</span>
              </div>

              <div className="bg-white shadow-md rounded-xl p-4 text-center border hover:shadow-lg transition">
                <p className="text-sm text-gray-500">Cancel Trip</p>
                <span className="text-2xl font-semibold text-red-500">0</span>
              </div>

              <div className="bg-white shadow-md rounded-xl p-4 text-center border hover:shadow-lg transition">
                <p className="text-sm text-gray-500">Booked Trip</p>
                <span className="text-2xl font-semibold text-blue-600">0</span>
              </div>
            </aside>
            {/* Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={user?.name}
                placeholder="Full Name"
                className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
              />

              <input
                type="email"
                name="email"
                value={user?.email}
                placeholder="Email Address"
                className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
              />

              <input
                type="tel"
                name="number"
                value={user?.phonenumber}
                placeholder="Phone Number"
                className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary sm:col-span-2"
              />
              <button
                type="button"
                onClick={() => {
                  setPhoneDraft(user?.phonenumber || "");
                  setChange(true);
                }}
                className="text-white hover:underline underline-offset-2 transition-transform ease-linear duration-300 "
              >
                Change Phone Number
              </button>
            </div>

            {/* Address */}
            <textarea
              name="address"
              value={user?.address}
              placeholder="Enter your address"
              className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows="3"
            />

            {/* Buttons */}
            {edit && (
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    (setedit(false), setshowedit(false), setbuttonedit(true));
                  }}
                  className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    (setedit(false), setshowedit(false), setbuttonedit(true));
                  }}
                  className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90"
                >
                  Save Changes
                </button>
              </div>
            )}

            <button> </button>
          </form>
        </div>
      </div>
      {change && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/35 p-4 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setChange(false);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="change-phone-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2
                id="change-phone-title"
                className="text-xl font-semibold text-primary"
              >
                Change phone number
              </h2>
              <button
                type="button"
                aria-label="Close phone number dialog"
                onClick={() => setChange(false)}
                className="rounded-lg px-3 py-1 text-2xl text-slate-500 hover:bg-slate-100"
              >
                &times;
              </button>
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setuserdata((currentUser) => ({
                  ...currentUser,
                  phonenumber: phoneDraft,
                }));
                setChange(false);
              }}
              className="space-y-4"
            >
              <label
                htmlFor="phone-number-draft"
                className="block text-sm font-medium text-slate-700"
              >
                Phone number
              </label>
              <input
                id="phone-number-draft"
                type="tel"
                value={phoneDraft}
                onChange={(event) => setPhoneDraft(event.target.value)}
                autoFocus
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <p className="text-sm text-slate-500">
                This preview updates on this page only; it is not saved to your
                account.
              </p>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setChange(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90"
                >
                  Preview update
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
};

export default Account;
