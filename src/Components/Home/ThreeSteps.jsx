import React from "react";
import createProfileImg from "../../assets/home/3easyStep/createProfile.avif";
import searchMatchesImg from "../../assets/home/3easyStep/searchIcon.jpg";
import connectJourneyImg from "../../assets/home/3easyStep/connectImg.webp";

const steps = [
  {
    image: createProfileImg,
    title: "Create your profile",
    description:
      "Sign up for free, add your details, and upload your photo to get started.",
  },
  {
    image: searchMatchesImg,
    title: "Search & Discover Matches",
    description:
      "Explore verified profiles that match your preferences and interests.",
  },
  {
    image: connectJourneyImg,
    title: "Connect & Start Your Journey",
    description:
      "Send interest, chat securely, and take the first step toward your happily ever after.",
  },
];

const ThreeSteps = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 text-center">
      {/* Heading */}
      <h2
        className="text-black font-semibold uppercase tracking-wide"
        style={{ fontFamily: "Arial, sans-serif" }}
      >
        Find Your Perfect
      </h2>
      <h1
        className="text-2xl sm:text-3xl md:text-4xl font-bold mt-1"
        style={{ fontFamily: "Arial, sans-serif", color: "#FF7A00" }}
      >
        Match In Just 3 Easy Steps
      </h1>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12 max-w-5xl mx-auto">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            {/* Image Card */}
            <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center justify-center w-64 h-48 mb-6 transition-transform duration-300 hover:-translate-y-2">
              <img
                src={step.image}
                alt={step.title}
                className="w-28 h-28 object-contain"
              />
            </div>

            {/* Title */}
            <h3
              className="text-lg font-semibold text-gray-800 mb-2"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              {step.title}
            </h3>

            {/* Description */}
            <p
              className="text-gray-600 text-sm max-w-xs"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ThreeSteps;
