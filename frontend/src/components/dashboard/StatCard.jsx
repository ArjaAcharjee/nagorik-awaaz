function StatCard({ icon: Icon, number, title, subtitle, color = "emerald" }) {
  const colorClasses = {
    emerald:
      "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
    orange:
      "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
    blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    green:
      "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 ${colorClasses[color] || colorClasses.emerald} rounded-xl flex items-center justify-center`}
        >
          {Icon && <Icon size={25} strokeWidth={1.8} />}
        </div>

        <span className="text-3xl font-bold text-slate-900 dark:text-white">
          {number}
        </span>
      </div>

      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
        {title}
      </h3>

      <p className="text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
    </div>
  );
}

export default StatCard;
