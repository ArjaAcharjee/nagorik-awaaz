function CommunitySection() {
  return (
    <section className="py-20 bg-emerald-600" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-block mb-6">
            <svg className="w-12 h-12 text-emerald-200" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          <blockquote className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            "Real change begins when citizens speak."
          </blockquote>
          <cite className="text-emerald-200 text-lg not-italic">
            — Nagorik Awaaz
          </cite>
        </div>
      </div>
    </section>
  );
}

export default CommunitySection;
