export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#FFF7ED] px-4 sm:px-6 py-16 sm:py-20 overflow-hidden"
    >
      {/* ---- Decorative Elements ---- */}
      <img
        src="/assets/cameralong.png"
        alt="Camera Illustration"
        className="absolute left-6 sm:left-10 top-1/2 transform -translate-y-1/2 w-28 sm:w-56 opacity-60"
      />

      <img
        src="/assets/halfmandala.png"
        alt="Mandala Decoration"
        className="absolute bottom-0 right-0 w-40 sm:w-64 opacity-40"
      />

      {/* ---- Content ---- */}
      <div className="max-w-4xl text-center relative z-10 scale-90 sm:scale-100">
        {/* Section Title */}
        <h2 className="text-2xl sm:text-4xl font-semibold text-gray-800 mb-2 font-serif">
          The Highlight Reel
        </h2>

        <img
          src="/assets/line.png"
          alt="Underline"
          className="mx-auto w-20 sm:w-28 mb-4 opacity-80"
        />

        <p className="text-gray-600 mb-8 sm:mb-10 text-sm sm:text-lg">
          Watch the magic we’ve captured.
        </p>

        {/* ---- YouTube Play Button Only ---- */}
        <div className="relative w-full max-w-3xl mx-auto flex items-center justify-center py-10 sm:py-16">
          <button
            onClick={() => window.open("https://www.youtube.com", "_blank")}
            className="flex items-center justify-center"
          >
            <img
              src="/assets/youtube.png"
              alt="YouTube Play Button"
              className="w-36 sm:w-60 hover:scale-110 transition-transform duration-200"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
