import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import logo from "../assets/Footer/footer-img.webp";
import Icons from "../Common/Icons";

const AdminLayout = () => {
  const [open, setOpen] = useState(false);

  const [hideMenu, sethideMenu] = useState(true);
  const [hideClose, sethideClose] = useState(false);

  const navi = useNavigate();
  const [signouts, setSignouts] = useState(false);
  const signout = () => {
    localStorage.removeItem("token");
    navi("/login");
  };
  return (
    <div className="flex min-h-screen  relative font-roboto pt-16 md:pt-0">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-black/60 text-white flex items-center justify-between px-4 z-50 shadow-md">
        <div className="flex items-center  gap-2">
          <img src={logo} alt="Logo" className="h-10 w-auto object-contain" />
        </div>
        {hideMenu && (
          <button
            className="bg-primary text-white p-2 rounded-lg shadow-md hover:bg-primary/80 transition"
            onClick={() => {
              (setOpen(true), sethideMenu(false), sethideClose(true));
            }}
          >
            <Menu size={24} />
          </button>
        )}
        {hideClose && (
          <button
            className="bg-primary text-white p-2 rounded-lg shadow-md hover:bg-primary/80 transition"
            onClick={() => {
              (setOpen(false), sethideMenu(true), sethideClose(false));
            }}
          >
            <Icons.Close size={24} />
          </button>
        )}
      </div>
      {/* SIDEBAR */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-64 bg-primary text-white z-50 transform transition-transform duration-300 
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Logo */}
        <div className="text-xl font-semibold border-b p-4">Admin Panel</div>

        {/* Menu */}
        <ul className="flex flex-col gap-3 p-4 ">
          <NavLink
            to="/admin/dashboard"
            onClick={() => {
              setOpen(false);
              sethideClose(false);
              sethideMenu(true);
            }}
            className={({ isActive }) =>
              `block p-2 rounded uppercase transition ${
                isActive
                  ? "bg-buttontext text-primary"
                  : "hover:bg-white/20 text-white"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/alltrip"
            onClick={() => {
              (setOpen(false), sethideClose(false), sethideMenu(true));
            }}
            className={({ isActive }) =>
              `block p-2 rounded uppercase transition ${
                isActive
                  ? "bg-buttontext text-primary"
                  : "hover:bg-white/20 text-white"
              }`
            }
          >
            All Trip
          </NavLink>

          <NavLink
            to="/admin/newtrip"
            onClick={() => {
              (setOpen(false), sethideClose(false), sethideMenu(true));
            }}
            className={({ isActive }) =>
              `block p-2 rounded uppercase transition ${
                isActive
                  ? "bg-buttontext text-primary"
                  : "hover:bg-white/20 text-white"
              }`
            }
          >
            Add Trip
          </NavLink>

          <NavLink
            to="/admin/hero-banners"
            onClick={() => {
              setOpen(false);
              sethideClose(false);
              sethideMenu(true);
            }}
            className={({ isActive }) =>
              `block p-2 rounded uppercase transition ${
                isActive
                  ? "bg-buttontext text-primary"
                  : "hover:bg-white/20 text-white"
              }`
            }
          >
            Home Banners
          </NavLink>

          <NavLink
            to="/admin/alluser"
            onClick={() => {
              (setOpen(false), sethideClose(false), sethideMenu(true));
            }}
            className={({ isActive }) =>
              `block p-2 rounded uppercase transition ${
                isActive
                  ? "bg-buttontext text-primary"
                  : "hover:bg-white/20 text-white"
              }`
            }
          >
            All Users
          </NavLink>

          <NavLink
            to="/admin/bookings"
            onClick={() => {
              setOpen(false);
              sethideClose(false);
              sethideMenu(true);
            }}
            className={({ isActive }) =>
              `block p-2 rounded uppercase transition ${
                isActive
                  ? "bg-buttontext text-primary"
                  : "hover:bg-white/20 text-white"
              }`
            }
          >
            Trip Bookings
          </NavLink>

          <NavLink
            to="/admin/help"
            onClick={() => {
              (setOpen(false), sethideClose(false), sethideMenu(true));
            }}
            className={({ isActive }) =>
              `block p-2 rounded uppercase transition ${
                isActive
                  ? "bg-buttontext text-primary"
                  : "hover:bg-white/20 text-white"
              }`
            }
          >
            Help
          </NavLink>

          <NavLink
            onClick={() => {
              (setSignouts(true),
                (setOpen(false), sethideClose(false), sethideMenu(true)));
            }}
            className={`block p-2 rounded uppercase transition`}
          >
            Signout
          </NavLink>
        </ul>
      </aside>
      {signouts && (
        <div className="fixed inset-0 bg-black/90 z-40 flex items-center justify-center">
          <div className="relative bg-white/90 p-6 rounded-lg shadow-md w-full max-w-md text-secondary">
            <button
              className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-100 transition"
              onClick={() => setSignouts(false)}
            >
              <Icons.Close className="w-5 h-5 text-gray-500 hover:text-red-500" />
            </button>

            <h2 className="text-lg font-semibold mb-4">Confirm Sign Out</h2>

            <p className="mb-6">Are you sure you want to sign out?</p>

            <div className="flex justify-end gap-4">
              <button
                onClick={() => setSignouts(false)}
                className="px-4 py-2 border rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                className="bg-primary text-white px-4 py-2 rounded-lg shadow-md hover:bg-primary/80 transition"
                onClick={signout}
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
      {/* OVERLAY (Mobile) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* MAIN CONTENT */}
    </div>
  );
};

export default AdminLayout;
