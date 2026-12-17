function AdminHeader() {
  return (
    <header className="bg-white border-b border-gray-200 px-8 py-5 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Admin Dashboard</h2>
        <p className="text-sm text-gray-500 mt-1">
          Manage and monitor citizen complaints
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-gray-100">
          🔔
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 border-l pl-4">
          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            A
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">Administrator</p>
            <p className="text-xs text-gray-500">System Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
