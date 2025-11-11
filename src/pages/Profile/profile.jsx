import React, { useState } from "react";
import img1 from "../../assets/profile/download.jpg";
import img2 from "../../assets/profile/image.jpg";
import img3 from "../../assets/profile/image1.jpg";

const ProfileSection = () => {
  const images = [img1, img2, img3];
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative min-h-screen w-full overflow-y-auto bg-gray-50">
      <div className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat" />
      {/* Navbar */}
      <nav className="sticky top-0 left-0 w-full z-20">
        <div className="flex justify-between items-center px-6 md:px-16 py-4 bg-white/90 backdrop-blur-md shadow-sm">
          <h1 className="text-2xl font-semibold text-gray-900">
            Matrimony Logo
          </h1>
          <div className="flex items-center gap-4">
            <button className="border border-orange-400 text-orange-500 px-6 py-2 rounded-full hover:bg-orange-400 hover:text-white transition">
              Sign In
            </button>
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2 text-white rounded-full transition shadow-md">
              Sign Up
            </button>
          </div>
        </div>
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
                className="text-white bg-transparent px-4 md:px-6 py-2 rounded-full hover:bg-orange-600 hover:text-white transition"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ---------- Profile Section ---------- */}
      <section className="max-w-5xl mx-auto bg-white mt-10 mb-20 rounded-2xl shadow-lg p-8 border border-gray-100">
        {/* Header */}
        <h2 className="text-2xl font-semibold text-orange-600 mb-4">
          Our Profile
        </h2>
        <hr className="border-t border-gray-300 mb-6" />

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Image Slider */}
          <div className="relative flex flex-col items-center">
            {/* Image */}
            <div className="relative">
              <img
                src={images[currentIndex]}
                alt="Profile"
                className="w-56 h-64 rounded-xl object-cover border-4 border-orange-400 shadow-lg transition-all duration-500 ease-in-out"
              />
              {/* Decorative Stars */}
              <div className="absolute -top-3 -right-3 text-yellow-400 text-3xl font-bold">
                ★
              </div>
              <div className="absolute -bottom-3 -left-3 text-yellow-400 text-3xl font-bold">
                ★
              </div>
            </div>

            {/* Slider Buttons */}
            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={prevImage}
                className="w-8 h-8 flex items-top justify-center rounded-full border border-orange-400 text-orange-600 hover:bg-orange-100 transition"
              >
                ←
              </button>
              <span className="border border-orange-400 text-orange-600 font-semibold w-10 h-10 flex items-center justify-center rounded-lg shadow">
                {currentIndex + 1}
              </span>
              <button
                onClick={nextImage}
                className="w-8 h-8 flex items-top justify-center rounded-full border border-orange-400 text-orange-600 hover:bg-orange-100 transition"
              >
                →
              </button>
            </div>
          </div>

          {/* Right Details */}
          <div className="md:col-span-2 space-y-6 text-xl text-gray-700">
            {/* Personal Details */}
            <div>
              <h2 className="text-orange-600 font-semibold mb-2">
                Personal Detail
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-1 text-gray-700 text-sm">
                <p>
                  <span className="font-semibold text-gray-800">
                    Full Name:
                  </span>{" "}
                  Ashu Anish Sahare
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Age / Sex:
                  </span>{" "}
                  26 Years / Female
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Gender:</span>{" "}
                  Female
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Marital Status:
                  </span>{" "}
                  Never Married
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Caste:</span> 96
                  Kuli Maratha
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Sub Caste:
                  </span>{" "}
                  Maratha
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Height:</span>{" "}
                  5.8 inch
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Weight:</span>{" "}
                  45 Kg
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Blood Group:
                  </span>{" "}
                  O+ve
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Physically Challenged:
                  </span>{" "}
                  Yes
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Complexion:
                  </span>{" "}
                  Fair
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Spectacle:
                  </span>{" "}
                  No
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Diet:</span>{" "}
                  Non-Veg
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Lens:</span> No
                </p>
              </div>
            </div>

            {/* Horoscope */}
            <div>
              <h3 className="text-orange-600 font-semibold mb-2">
                Horoscope Details
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-1 text-gray-700 text-sm">
                <p>
                  <span className="font-semibold text-gray-800">
                    Birth Date*:
                  </span>{" "}
                  DD:MM:YYYY
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Birth Time:
                  </span>{" "}
                  HH:MM:SS
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Rashi:</span>{" "}
                  Mesh
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Birth Place/District:
                  </span>{" "}
                  96 Kuli Maratha
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Nakshatra:
                  </span>{" "}
                  Hastra
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Charan:</span> 4
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Nadi:</span>{" "}
                  Adhya
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Gan:</span> Dev
                  Gan
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Mangal:</span>{" "}
                  Yes
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Gotra/Devak:
                  </span>{" "}
                  Gotra / Devak
                </p>
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-orange-600 font-semibold mb-2">
                Education & Professional Details
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-1 text-gray-700 text-sm">
                <p>
                  <span className="font-semibold text-gray-800">
                    Education*:
                  </span>{" "}
                  Engineer
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Native Taluka:
                  </span>{" "}
                  Your Taluka
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Occupation:
                  </span>{" "}
                  Business
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Home Town:
                  </span>{" "}
                  Nagpur
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Annual Income:
                  </span>{" "}
                  1200000000
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Current City:
                  </span>{" "}
                  Pune
                </p>
              </div>
            </div>

            {/* Family */}
            <div>
              <h3 className="text-orange-600 font-semibold mb-2">
                Family Background
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-1 text-gray-700 text-sm">
                <p>
                  <span className="font-semibold text-gray-800">
                    Father’s Name:
                  </span>{" "}
                  Harekrishna
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Father’s Occupation:
                  </span>{" "}
                  Farmer
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Mother’s Name:
                  </span>{" "}
                  Rutuja
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Mother’s Occupation:
                  </span>{" "}
                  House Wife
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Brothers:</span>{" "}
                  0
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Married Brothers:
                  </span>{" "}
                  0
                </p>
                <p>
                  <span className="font-semibold text-gray-800">Sisters:</span>{" "}
                  2
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Married Sisters:
                  </span>{" "}
                  2 Married
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Parents Occupation:
                  </span>{" "}
                  Yes
                </p>
                <p>
                  <span className="font-semibold text-gray-800">
                    Parents Residing In:
                  </span>{" "}
                  Parents Residing
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProfileSection;
