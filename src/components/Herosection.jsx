import React from "react";
import vFilmsLogo from "../assets/vFilmsLogo.png"; // import your logo

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="bg-[#FFF7ED] min-h-screen flex justify-center items-center px-6 py-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Section (Logo + Mandala) */}
        <div className="flex justify-center lg:justify-start relative">
          <div className="relative">
            <img
              src="/assets/mandala.png"
              alt="Mandala Design"
              className="w-[280px] sm:w-[360px] md:w-[460px] opacity-70"
            />

            {/* Replacing text with logo */}
            <img
              src={vFilmsLogo} 
              alt="V Films Logo"
              className="absolute inset-0 mx-auto my-auto w-40 sm:w-56 md:w-72"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>

        {/* Right Section (Text Content) */}
        <div className="text-center lg:text-left">
          <p
            className="text-2xl sm:text-3xl md:text-4xl mb-4 leading-snug font-bold"
            style={{ fontFamily: "Georgia, serif", color: "#0F2B46" }}
          >
            Varnan is where stories find their voice and form
          </p>

          <p
            className="text-[#F97316] text-lg md:text-xl mb-6 tracking-wide font-bold"
            style={{ fontFamily: "Cambria, serif" }}
          >
            Films . Brands . Art
          </p>

          <p
            className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl font-semibold"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            Since 2008, V’s been telling stories — stories of people,
            their journeys, and the places that shape them. Some begin in
            polished boardrooms, others in humble village squares. But every
            story starts the same way: by listening with intuition.
            <br /><br />
            V believes it takes trust, patience, and an eye for the unseen
            to capture what truly matters. V doesn’t just tell stories — V
            honors them.
          </p>
        </div>

      </div>
    </section>
  );
}
