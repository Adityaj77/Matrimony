// import ImgBg from "../../assets/home/heroBg.jpg";
const bgImageUrl = new URL("../../assets/home/BgHero.jpeg", import.meta.url).href;

 
const HeroSection = () => {
  return (
    <div className="relative h-160 w-full overflow-hidden">
      {/* Background as a layer (no <img/>) */}
      {/* <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${ImgBg})` }}
      /> */}
      <div
  className="absolute  inset-0 bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url(${bgImageUrl})` }}
/>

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
 