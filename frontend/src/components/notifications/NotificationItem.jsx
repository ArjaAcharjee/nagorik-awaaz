function NotificationItem({ notification }) {
  return (
    <div
      className={`rounded-xl border p-4 transition hover:shadow-sm ${
        notification.unread
          ? "border-emerald-200 bg-emerald-50/50 dark:border-emerald-900 dark:bg-emerald-950/20"
          : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">
            {notification.title}
          </h3>

          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {notification.message}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            {notification.time}
          </p>
        </div>

        {notification.unread && (
          <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
        )}
      </div>
    </div>
  );
}

export default NotificationItem;