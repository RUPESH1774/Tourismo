import AdminNavbar from "./AminNavbar";

const AdminLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen">
      
      {/* Sidebar */}
      <AdminNavbar />

      {/* Content */}
      <div className="flex-1 bg-gray-100 py-10 font-roboto p-6">
        {children}
      </div>

    </div>
  );
};

export default AdminLayout;