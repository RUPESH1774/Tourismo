import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import travel from "../assets/AllLL&R/travel.webp";
import axios from "axios";
import { toast } from "react-toastify";
import logo from "../assets/logos.png";
import { useState } from "react";
import Icons from "../Common/Icons";
const Login = () => {
  const navi = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const Loginme = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/user/login`,
        {
          email,
          password,
        },
      );

      // store token
      localStorage.setItem("token", response.data.token);

      // store role
      localStorage.setItem("role", response.data.role);

      if (response.data.role === "admin") {
        navi("/admin/dashboard");
        toast.success("Admin Login Successful!");
        console.log(response?.data);
        const adminId = response.data.user.id;

        localStorage.setItem("adminid", adminId);

        console.log("Stored Admin ID:", adminId);
      } else {
        navi(location.state?.from || "/account");
        const userid = response.data.user.id;
        localStorage.setItem("userid", userid);

        console.log("Stored User ID:", userid);
        console.log(response?.data);
        toast.success(`${response?.data?.user?.name} Login Successful!`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
      console.error(err);
    }
  };
  return (
    // <div className="font-roboto text-white md:text-secondary">
    //   <div className="flex justify-center items-center min-h-screen bg-gray-100">
    //     <div className="relative flex bg-white shadow-lg rounded-2xl overflow-hidden max-w-4xl w-full h-[400px]">
    //       {/* Back Arrow */}

    //       <aside className="w-full md:w-1/2 p-8 flex flex-col justify-center items-center relative">
    //         {/* Background ONLY on small screens */}
    //         <div
    //           className="absolute inset-0 bg-black/40 md:hidden bg-cover bg-center bg-no-repeat"
    //           style={{ backgroundImage: `url(${travel})` }}
    //         ></div>
    //         <div className="w-full max-w-md relative z-10">
    //           <h2 className="text-3xl font-bold text-white md:text-secondary text-center">
    //             Login
    //           </h2>

    //           <p className="text-center text-buttontext md:text-gray-500 mt-2">
    //             Welcome back! Please login to your account
    //           </p>

    //           <form className="space-y-4 mt-6" onSubmit={Loginme}>
    //             {/* Email */}
    //             <div>
    //               <label className="block text-sm font-medium text-gray-700">
    //                 Email Address
    //               </label>
    //               <input
    //                 type="email"
    //                 placeholder="Enter your email"
    //                 className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none text-secondary"
    //                 value={email}
    //                 onChange={(e) => setEmail(e.target.value)}
    //               />
    //             </div>

    //             {/* Password */}
    //             <div>
    //               <label className="block text-sm font-medium text-gray-700">
    //                 Password
    //               </label>
    //               <input
    //                 type="password"
    //                 placeholder="Enter your password"
    //                 className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none text-secondary"
    //                 value={password}
    //                 onChange={(e) => setPassword(e.target.value)}
    //               />
    //             </div>

    //             <button className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90">
    //               Login
    //             </button>
    //           </form>

    //           <p className="text-center text-slate-800 md:text-gray-600 text-sm mt-4">
    //             Don’t have an account?{" "}
    //             <span
    //               className="text-slate-700 md:text-blue-600 cursor-pointer hover:underline"
    //               onClick={() => navi("/register")}
    //             >
    //               Sign_up
    //             </span>
    //           </p>
    //         </div>
    //       </aside>

    //       {/* Right Side - Image */}
    //       <aside className="hidden md:block w-1/2 h-full">
    //         <img
    //           className="w-full h-full object-cover"
    //           src={travel}
    //           alt="travel"
    //         />
    //       </aside>
    //     </div>
    //   </div>
    // </div>
    <div className="font-roboto min-h-screen flex items-center justify-center p-4 sm:p-6 bg-slate-100">
      <div className="relative flex flex-col md:flex-row bg-white shadow-2xl rounded-3xl overflow-hidden max-w-4xl w-full md:min-h-[480px]">
        {/* Form Section */}
        <aside className="w-full md:w-1/2 p-8 sm:p-10 flex flex-col justify-center relative">
          {/* Mobile Background Image + Dark Overlay */}
          <div
            className="absolute inset-0 md:hidden bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${travel})` }}
          />
          <div className="absolute inset-0 md:hidden bg-black/65 backdrop-blur-[2px]" />
          <div className="w-full max-w-sm mx-auto relative z-10">
            <div className="text-center mb-8">
              <img className="h-20 w-fit mx-auto" src={logo} alt="Logo" />
              <h2 className="text-3xl font-bold text-white md:text-secondary tracking-tight">
                Welcome Back
              </h2>
              <p className="text-sm text-slate-200 md:text-gray-500 mt-2">
                Please login to your Tourismo account
              </p>
            </div>
            <form className="space-y-5" onSubmit={Loginme}>
              {/* Email */}
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-200 md:text-secondary/80"
                >
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full mt-1.5 px-3.5 py-2.5 text-sm text-secondary bg-white/95 md:bg-gray-50 border border-primary/30 rounded-xl focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/25 outline-none transition"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {/* Password */}
              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-200 md:text-secondary/80"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter your password"
                    className="w-full mt-1.5 px-3.5 py-2.5 pr-14 text-sm text-secondary bg-white/95 md:bg-gray-50 border border-primary/30 rounded-xl focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/25 outline-none transition"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 mt-0.5 text-xs font-semibold text-primary hover:underline"
                  >
                    {showPassword ? <Icons.Closeye className="h-20"/> : <Icons.openeye className="h-20"/>}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white font-semibold py-2.5 rounded-xl shadow-md shadow-primary/30 hover:bg-primary/90 active:scale-[0.99] transition"
              >
                Login
              </button>
            </form>
            <p className="text-center text-slate-200 md:text-gray-600 text-sm mt-6">
              Don’t have an account?{" "}
              <button
                type="button"
                className="font-semibold text-buttontext md:text-blue-600 hover:underline"
                onClick={() => navi("/register")}
              >
                Sign up
              </button>
            </p>
          </div>
        </aside>
        {/* Right Side - Image */}
        <aside className="hidden md:block md:w-1/2 relative">
          <img
            className="w-full h-full object-cover"
            src={travel}
            alt="Travel destination"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-8 text-white">
            <p className="text-xs uppercase tracking-widest text-white/80 font-semibold">
              Tourismo
            </p>
            <h3 className="text-2xl font-bold mt-1">
              Pick up right where your journey left off.
            </h3>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Login;
