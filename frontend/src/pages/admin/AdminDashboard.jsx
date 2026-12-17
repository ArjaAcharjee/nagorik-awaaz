import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminHeader from "../../components/admin/AdminHeader";

const stats = [
  {
    title: "Total Complaints",
    value: "—",
    icon: "📋",
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Pending",
    value: "—",
    icon: "⏳",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "In Progress",
    value: "—",
    icon: "⚙️",
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Resolved",
    value: "—",
    icon: "✅",
    color: "bg-green-100 text-green-600",
  },
];

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-800">
              Dashboard Overview
            </h1>
            <p className="text-gray-500 mt-1">
              Welcome back, Administrator. Here's what's happening today.
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {stats.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{item.title}</p>
                    <h2 className="text-3xl font-bold text-gray-800 mt-3">
                      {item.value}
                    </h2>
                  </div>

                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${item.color}`}
                  >
                    {item.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Sections */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
            <div className="xl:col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    Recent Complaints
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Latest issues reported by citizens
                  </p>
                </div>

                <span className="text-sm text-indigo-600 font-medium">
                  View All →
                </span>
              </div>

              <div className="text-center py-12">
                <div className="text-4xl mb-3">📭</div>
                <p className="text-gray-600 font-medium">
                  No complaint data loaded yet
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  We'll connect this section to the backend next.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-800">
                Complaint Status
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Overview of complaint progress
              </p>

              <div className="space-y-6 mt-8">
                {[
                  { label: "Pending", color: "bg-yellow-400" },
                  { label: "In Progress", color: "bg-purple-500" },
                  { label: "Resolved", color: "bg-green-500" },
                  { label: "Rejected", color: "bg-red-500" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">{item.label}</span>
                      <span className="text-gray-400">—</span>
                    </div>

                    <div className="h-2 bg-gray-100 rounded-full">
                      <div
                        className={`h-2 w-0 rounded-full ${item.color}`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Quick Actions
            </h3>

            <div className="flex flex-wrap gap-3">
              <button className="px-5 py-3 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
                Manage Complaints
              </button>

              <button className="px-5 py-3 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
                View Analytics
              </button>

              <button className="px-5 py-3 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
                Manage Citizens
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
