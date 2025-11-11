const bgImageUrl = new URL("../../assets/BgFrame.png", import.meta.url).href;

const HeroSection = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background as a layer (no <img/>) */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImageUrl})` }}
      />
      <nav className="absolute top-0 left-0 w-full z-20">
        {/* Main White Navbar */}
        <div className="flex justify-between items-center px-6 md:px-16 py-4 bg-white/90 backdrop-blur-md shadow-sm">
          {/* Logo */}
          <h1 className="text-2xl font-semibold text-gray-900">
            Matrimony Logo
          </h1>

          {/* Buttons */}
          <div className="flex items-center gap-4">
            <button className="border border-orange-400 text-orange-500 px-6 py-2 rounded-full hover:bg-orange-400 hover:text-white transition">
              Sign In
            </button>

            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2 text-white rounded-full transition shadow-md">
              Sign Up
            </button>
          </div>
        </div>

        {/* Transparent Orange Under-Panel */}
        <div className="w-full bg-orange-500/70 backdrop-blur-sm py-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
            {[
              "Home",
              "Search Profiles",
              "Brides",
              "Grooms",
              "Success Stories",
              "Membership Plans",
              "Contact Us",
            ].map((label) => (
              <button
                key={label}
                className="text-white bg-white/0 px-4 md:px-6 py-2 rounded-full hover:bg-orange-600 hover:text-white transition"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>
      {/* Dark overlay above the image */}
      <div className="absolute inset-0 -z-10 bg-/20" />

      {/* Bottom Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end items-center px-4 text-center pb-10">
        <h1 className="text-white text-3xl md:text-5xl font-serif font-semibold leading-snug drop-shadow-lg">
          SEARCH YOUR LIFE <br /> PARTNER
        </h1>

        <button
          className="mt-6 px-8 py-3 text-lg font-medium rounded-full text-white 
                     bg-orange-500 transition-all duration-300 
                     hover:bg-orange-600 hover:shadow-[0_0_25px_4px_rgba(255,140,0,0.7)]"
        >
          FIND YOUR MATCH
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
