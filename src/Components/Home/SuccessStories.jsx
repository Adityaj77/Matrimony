import { MapPin, ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import coupleImg1 from "../../assets/home/SuccessStories/coupleImg1.jpg";
import coupleImg2 from "../../assets/home/SuccessStories/coupleImg2.jpg";
import coupleImg5 from "../../assets/home/SuccessStories/coupleIMG5.avif";

const SuccessStories = () => {
  const successStories = [
    {
      id: 1,
      name: "Vinayak & Kavita",
      title: "From a Click to a Lifetime",
      location: "Nandgaon,Kolhapur",
      story:
        "I joined Eternal Match with little hope, but one message from Priya changed everything. Our first conversation felt so natural — now we’re happily married and thankful every day for this platform. Thank you, Eternal Match, for bringing us together!",
      image: coupleImg1,
    },
    {
      id: 2,
      name: "Shubham & Ananya",
      title: "Modern Love, Traditional Values",
      location: "Delhi, India",
      story:
        "We connected over our shared love for classical music and family values. Eternal Match understood exactly what we were looking for. Today, we’re building a beautiful life together filled with harmony and understanding.",
      image: coupleImg2,
    },
    {
      id: 3,
      name: "Piyush & Sneha",
      title: "Cross-Cultural Connection",
      location: "Mumbai, Maharashtra",
      story:
        "Despite being from different states, we found common ground in our aspirations and dreams. Eternal Match's detailed profiles helped us understand each other's backgrounds better. We're grateful for this beautiful journey!",
      image: coupleImg5,
    },
  ];

  const [currentStory, setCurrentStory] = useState(0);

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % successStories.length);
  };

  const prevStory = () => {
    setCurrentStory(
      (prev) => (prev - 1 + successStories.length) % successStories.length
    );
  };

  const currentProfile = successStories[currentStory];

  return (
    <section className="bg-white py-4">
      {/* === MATRIMONY MESSAGE SECTION === */}
      <div
        className="py-12 px-4 flex justify-center items-center mb-12"
        style={{ backgroundColor: "#FFF7F0" }}
      >
        <div className="max-w-3xl text-center ">
          <p
            className="text-gray-800 text-base md:text-lg font-semibold leading-relaxed tracking-wide"
            style={{ fontFamily: "'Garamond', 'Times New Roman', serif" }}
          >
            AT MATRIMONY, WE BELIEVE THAT{" "}
            <span className="text-orange-500 font-bold">MARRIAGE</span> IS MORE
            THAN <span className="text-orange-500 font-bold">JUST A MATCH</span>{" "}
            — IT’S THE BEGINNING OF A LIFELONG JOURNEY OF LOVE, TRUST, AND
            UNDERSTANDING.
          </p>
        </div>
      </div>

      {/* === SUCCESS STORY CARD SECTION === */}
      <div className="flex justify-end ">
        <div className="w-full max-w-5xl mx-auto ">
          <div className="relative flex justify-center ">
            {/* === IMAGE CARD === */}
            <div className="absolute -top-10 -left-6 md:-left-14 w-72 h-72 md:w-96 md:h-96 z-20 group">
              <div className="w-full h-full rounded-2xl shadow-2xl overflow-hidden border-4 border-white transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <img
                  src={currentProfile.image}
                  alt={currentProfile.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* === INFO CARD === */}
            <div className="bg-gray-100 rounded-2xl shadow-lg p-10 pt-20 md:pt-24 w-full md:w-[540px] min-h-[460px] flex flex-col justify-between relative z-10 ml-24 md:ml-48">
              {/* === TOP CONTENT === */}
              <div>
                <h4 className="text-gray-500 uppercase tracking-[0.2em] text-xs mb-2">
                  Success Stories
                </h4>

                <h2
                  className="text-gray-800 font-bold text-3xl mb-3 leading-snug"
                  style={{ fontFamily: "Garamond, serif" }}
                >
                  {currentProfile.name} — {currentProfile.title}
                </h2>

                <div className="flex items-center text-sm text-orange-500 mb-4">
                  <MapPin size={18} className="mr-1" />
                  <a href="#" className="text-teal-600 hover:underline">
                    {currentProfile.location}
                  </a>
                </div>

                <p
                  className="text-gray-600 text-base leading-relaxed"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  “{currentProfile.story}”
                </p>
              </div>

              {/* === BOTTOM SECTION: DOTS + ARROWS === */}
              <div className="flex justify-between items-center mt-8">
                {/* Pagination Dots */}
                <div className="flex gap-2">
                  {successStories.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2.5 h-2.5 rounded-full transition-colors ${
                        index === currentStory ? "bg-orange-500" : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>

                {/* Navigation Arrows */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={prevStory}
                    className="w-9 h-9 flex items-center justify-center border border-gray-300 rounded-full hover:bg-orange-50 transition"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    onClick={nextStory}
                    className="w-9 h-9 flex items-center justify-center border border-gray-300 rounded-full hover:bg-orange-50 transition"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
