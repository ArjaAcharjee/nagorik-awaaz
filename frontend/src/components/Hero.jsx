import heroBg from "../assets/hero-bg.png";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-80px)] overflow-hidden bg-cover bg-center bg-no-repeat dark:bg-gray-900"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-white/10 dark:bg-gray-950/75" />

      {/* Hero Container */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-12">

          {/* ================= LEFT CONTENT ================= */}
          <div className="text-center lg:text-left">

            <h1
              className="
                mb-5
                text-3xl
                font-semibold
                leading-tight
                text-slate-900
                dark:text-white
                sm:text-4xl
                lg:text-5xl
              "
            >
              A Cleaner, Safer,
              <br />
              Better Tomorrow
              <br />
              Starts with You
            </h1>

            <p
              className="
                mx-auto
                mb-7
                max-w-2xl
                text-base
                leading-relaxed
                text-slate-700
                dark:text-slate-200
                sm:text-lg
                lg:mx-0
                lg:text-xl
              "
            >
              Report civic issues in your area and help build a better
              community.
            </p>

            {/* Buttons */}
            <div
              className="
                flex
                flex-col
                justify-center
                gap-3
                sm:flex-row
                lg:justify-start
              "
            >
              {/* Report Issue */}
              <button
                type="button"
                className="
                  rounded-xl
                  bg-emerald-600
                  px-7
                  py-3.5
                  font-semibold
                  text-white
                  shadow-lg
                  transition-all
                  duration-200
                  hover:bg-emerald-700
                  hover:shadow-xl
                  active:scale-95
                "
              >
                Report an Issue →
              </button>

              {/* How It Works */}
              <button
                type="button"
                className="
                  rounded-xl
                  border-2
                  border-slate-300
                  bg-white/85
                  px-7
                  py-3.5
                  font-semibold
                  text-slate-700
                  shadow-sm
                  backdrop-blur-sm
                  transition-all
                  duration-200
                  hover:bg-white
                  hover:shadow-md
                  active:scale-95
                  dark:border-slate-600
                  dark:bg-slate-800/85
                  dark:text-white
                  dark:hover:bg-slate-800
                "
              >
                Learn How It Works
              </button>
            </div>
          </div>

          {/* ================= RIGHT STATS CARD ================= */}
          <div className="relative lg:translate-y-10">

            <div
              className="
                rounded-3xl
                bg-emerald-50/45
                p-5
                shadow-2xl
                backdrop-blur-sm
                sm:p-7
                dark:bg-emerald-950/50
              "
            >

              {/* ================= STATS ================= */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                {/* Issues Reported */}
                <div
                  className="
                    rounded-2xl
                    bg-white/95
                    p-5
                    shadow-md
                    transition-transform
                    duration-200
                    hover:-translate-y-1
                    dark:bg-slate-800/95
                  "
                >
                  <div
                    className="
                      mb-4
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-xl
                      bg-emerald-100
                      text-xl
                      dark:bg-emerald-900
                    "
                  >
                    🏠
                  </div>

                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    5K+
                  </div>

                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    Issues Reported
                  </div>
                </div>

                {/* Resolved */}
                <div
                  className="
                    rounded-2xl
                    bg-white/95
                    p-5
                    shadow-md
                    transition-transform
                    duration-200
                    hover:-translate-y-1
                    dark:bg-slate-800/95
                  "
                >
                  <div
                    className="
                      mb-4
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-xl
                      bg-emerald-100
                      text-xl
                      dark:bg-emerald-900
                    "
                  >
                    ✓
                  </div>

                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    85%
                  </div>

                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    Resolved
                  </div>
                </div>

                {/* Citizens */}
                <div
                  className="
                    rounded-2xl
                    bg-white/95
                    p-5
                    shadow-md
                    transition-transform
                    duration-200
                    hover:-translate-y-1
                    dark:bg-slate-800/95
                  "
                >
                  <div
                    className="
                      mb-4
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-xl
                      bg-emerald-100
                      text-xl
                      dark:bg-emerald-900
                    "
                  >
                    👥
                  </div>

                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    10K+
                  </div>

                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    Citizens
                  </div>
                </div>

              </div>

              {/* ================= REAL-TIME UPDATE ================= */}
              <div
                className="
                  mt-5
                  rounded-2xl
                  bg-white/95
                  p-5
                  shadow-md
                  dark:bg-slate-800/95
                "
              >
                <div className="flex items-center gap-4">

                  <div
                    className="
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-emerald-100
                      text-xl
                      dark:bg-emerald-900
                    "
                  >
                    ⚡
                  </div>

                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      Real-time Updates
                    </div>

                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      Track your issues 24/7
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;