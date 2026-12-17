import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/admin", icon: "📊" },
  { name: "All Complaints", path: "/admin/complaints", icon: "📋" },
  { name: "Analytics", path: "/admin/analytics", icon: "📈" },
  { name: "Citizens", path: "/admin/citizens", icon: "👥" },
];

function AdminSidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      <div className="px-6 py-7 border-b border-slate-700">
        <h1 className="text-xl font-bold">Nagorik Awaaz</h1>
        <p className="text-xs text-slate-400 mt-1">Admin Control Panel</p>
      </div>

      <div className="px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold">
            A
          </div>
          <div>
            <p className="font-semibold text-sm">Administrator</p>
            <p className="text-xs text-slate-400">System Admin</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-3 space-y-2">
        <p className="text-xs uppercase tracking-wider text-slate-500 px-3 mb-3">
          Main Menu
        </p>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/admin"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <NavLink
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-slate-300 hover:bg-slate-800"
        >
          <span>🏠</span>
          Back to Citizen Site
        </NavLink>
      </div>
    </aside>
  );
}

export default AdminSidebar;
