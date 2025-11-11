import React from "react";

const ContactSection = () => {
  return (
    <section className="bg-[#fff7f2]  px-6 flex flex-col items-center">
      {/* Title */}
      <h2 className="text-3xl sm:text-4xl mt-4 font-bold text-orange-500 mb-4 text-center">
        Contact Us
      </h2>

      {/* Contact Form Card */}
      <div className="bg-white shadow-lg rounded-2xl mb-5 sm:p-10 w-full max-w-2xl">
        <h3 className="text-lg font-semibold text-gray-700 mb-6">
          SEND US A MESSAGE
        </h3>

        <form className="space-y-5">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              FULL NAME*
            </label>
            <input
              type="text"
              placeholder="Enter Your Full Name"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"
            />
          </div>

          {/* Email + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                EMAIL ADDRESS*
              </label>
              <input
                type="email"
                placeholder="your.email@example.com"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                PHONE NUMBER*
              </label>
              <input
                type="tel"
                placeholder="+91- 00000 00000"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              SUBJECT*
            </label>
            <select className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none">
              <option>Select A Subject</option>
              <option>General Inquiry</option>
              <option>Support</option>
              <option>Feedback</option>
              <option>Partnership</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              MESSAGE
            </label>
            <textarea
              rows="4"
              placeholder="Tell Us How We Can Help You"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-orange-500 text-white font-semibold rounded-md py-3 hover:bg-orange-600 transition"
            >
              Send message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
