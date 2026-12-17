import logoImage from "../assets/nagorik-awaaz-logo.png";

function Logo({ sidebar = false }) {
  if (sidebar) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white px-4 py-4 text-center">
        <img
          src={logoImage}
          alt="Nagorik Awaaz"
          className="h-16 w-16 object-contain"
        />

        <h1 className="mt-2 whitespace-nowrap text-xl font-bold tracking-tight">
          <span className="text-emerald-700">Nagorik</span>{" "}
          <span className="text-orange-500">Awaaz</span>
        </h1>

        <p className="mt-0.5 whitespace-nowrap text-[11px] text-slate-600">
          Civic Issues. Stronger Communities.
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <img
        src={logoImage}
        alt="Nagorik Awaaz"
        className="h-12 w-12 shrink-0 rounded-xl object-cover"
      />

      <div className="min-w-0">
        <h1 className="whitespace-nowrap text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
          Nagorik Awaaz
        </h1>

        <p className="whitespace-nowrap text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          Civic Issues. Stronger Communities.
        </p>
      </div>
    </div>
  );
}

export default Logo;