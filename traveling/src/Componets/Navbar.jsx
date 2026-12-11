import { NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import Icons from "../Common/icons";
import { useEffect, useState } from "react";
import logo from "../assets/logos.png";
import maleProfile from "../assets/Account/profile.png";
import femaleProfile from "../assets/Account/woman.png";
import axios from "axios";
const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "My Booking", path: "/my_booking" },
  { label: "Favourite", path: "/favourite" },
  { label: "Booking", path: "/Alltrips" },
  { label: "Contact", path: "/contact" },
  { label: "Account", path: "/account" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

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

        setUser(data.users);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(
            "Unable to load the account gender for the navbar:",
            error,
          );
        }
      }
    };

    fetchProfile();
    return () => controller.abort();
  }, [token]);

  const gender =
    typeof user?.gender === "string" ? user.gender.trim().toLowerCase() : "";
  const accountAvatar =
    gender === "male"
      ? maleProfile
      : gender === "female"
        ? femaleProfile
        : null;

  const accountLabel = (
    <span className="inline-flex items-center gap-2">
      {accountAvatar && (
        <img
          src={accountAvatar}
          alt=""
          aria-hidden="true"
          className="h-7 w-7 rounded-full object-cover border border-white/60"
        />
      )}
      Account
    </span>
  );

  return (
    <header className="sticky top-0 z-30 -mb-16">
      {/* TOP NAV */}
      <nav className="flex h-16 items-center justify-between border-b border-white/15  px-6 text-white shadow-sm backdrop-blur-lg transition-all duration-300 md:px-10 lg:px-16">
        <NavLink
          to="/"
          className="flex shrink-0 items-center transition-transform duration-200 hover:scale-105"
        >
          <img
            className="block h-12 w-28 object-contain sm:h-14 sm:w-36"
            src={logo}
            alt="Logo"
          />
        </NavLink>
        {/* Desktop Menu */}
        <ul className="hidden gap-6 md:flex lg:gap-10">
          {navItems.map(({ label, path }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `relative inline-block py-1 font-roboto font-medium text-sm cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-left after:bg-white/80 after:transition-transform after:duration-300 after:ease-out ${
                    isActive
                      ? " after:scale-x-100 text-secondary/80"
                      : "text-white/80 after:scale-x-0 hover:text-white hover:after:scale-x-100"
                  }`
                }
              >
                {label === "Account" ? accountLabel : label}
              </NavLink>
            </li>
          ))}
        </ul>
        {/* Mobile Toggle Button */}
        <button
          type="button"
          aria-label="Open menu"
          className="text-primary transition-transform duration-200 hover:scale-110 active:scale-90 md:hidden"
          onClick={() => setOpen(true)}
        >
          <Menu size={28} />
        </button>
      </nav>

      {/* OVERLAY (fades in/out smoothly) */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 md:hidden transition-opacity duration-300 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* SIDE DRAWER */}
      <aside
        className={`fixed top-0 right-0 h-full w-64 bg-primary/85 backdrop-blur-md shadow-xl z-50 md:hidden transform transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-between items-center p-4 border-b border-white/20">
          <h2 className="font-semibold text-lg text-buttontext">Menu</h2>
          <button
            type="button"
            aria-label="Close menu"
            className="transition-transform duration-300 hover:rotate-90 active:scale-90"
            onClick={() => setOpen(false)}
          >
            <Icons.Close size={30} className="text-buttontext" />
          </button>
        </div>

        {/* Mobile Menu Items (staggered entrance) */}
        <ul className="flex flex-col p-4 space-y-4">
          {navItems.map(({ label, path }, index) => (
            <li
              key={path}
              style={{ transitionDelay: open ? `${index * 60}ms` : "0ms" }}
              className={`transition-all duration-300 ease-out ${
                open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"
              }`}
            >
              <NavLink
                to={path}
                end={path === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `inline-block font-roboto font-medium text-lg cursor-pointer transition-all duration-200 hover:translate-x-2 ${
                    isActive ? "text-black underline" : "text-text"
                  }`
                }
              >
                {label === "Account" ? accountLabel : label}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>
    </header>
  );
};

export default Navbar;
