import React from "react";
import { ShieldCheck, Lock, BrainCircuit } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck size={60} className="text-orange-500 mb-4" />,
    title: "100% VERIFIED & GENUINE PROFILES",
    description:
      "At matrimony, we don't just help you find a match — we help you discover the right match.",
  },
  {
    icon: <Lock size={60} className="text-orange-500 mb-4" />,
    title: "SAFE, SECURE & CONFIDENTIAL",
    description:
      "Your privacy is our priority. All your information is safely encrypted, and you decide what details to share and when.",
  },
  {
    icon: <BrainCircuit size={60} className="text-orange-500 mb-4" />,
    title: "SMART MATCHMAKING TECHNOLOGY",
    description:
      "Our intelligent matchmaking algorithm suggests profiles that match your lifestyle, interests, and preferences — making your search faster and more meaningful.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-16 px-6 text-center">
      {/* Heading */}
      <h2
        className="text-3xl md:text-[40px] font-bold uppercase text-black mb-6"
        style={{
          fontFamily: "Garamond, serif",
          lineHeight: "48px",
        }}
      >
        Why Choose Us?
      </h2>

      {/* Subtext */}
      <p
        className="max-w-3xl mx-auto mb-16 text-gray-700"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 400,
          fontSize: "18px",
          lineHeight: "30px",
          letterSpacing: "-0.2px",
        }}
      >
        At Matrimony, we combine modern technology with traditional values to
        help you find your perfect life partner. Our platform is built on trust,
        transparency, and genuine connections — offering verified profiles,
        smart matchmaking, and complete privacy protection. Whether you’re
        searching within your community or beyond, we make your journey to
        marriage simple, secure, and successful.
      </p>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl border border-gray-200 shadow-md p-8 flex flex-col items-center text-center hover:shadow-lg transition-all duration-300 w-full min-h-[280px]"
          >
            {/* Icon */}
            {feature.icon}

            {/* Title */}
            <h3
              className="text-orange-500 font-semibold text-base uppercase mb-3"
              style={{
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.5px",
              }}
            >
              {feature.title}
            </h3>

            {/* Description */}
            <p
              className="text-gray-600 text-sm leading-relaxed"
              style={{
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
