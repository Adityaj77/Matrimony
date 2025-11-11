/* eslint-disable react/prop-types */
import React from "react";
import { X } from "lucide-react";

const NotificationPanel = ({ open, onClose }) => {
  return (
    <>
      {/* Background Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 z-40 
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      ></div>

      {/* Sidebar Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-[380px] bg-white shadow-2xl border-l z-50 transition-transform duration-300 
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-lg font-semibold">Notifications</h2>
          <button onClick={onClose}>
            <X size={24} className="text-gray-600 hover:text-black" />
          </button>
        </div>

        {/* Notification Content */}
        <div className="p-5 space-y-5">
          <div className="p-4 border rounded-xl bg-white shadow-sm">
            <p className="text-gray-700 text-sm">
              You’ve received a new interest request. View the profile and see
              if you’d like to connect.
            </p>
            <p className="text-gray-600 text-sm mt-2 font-medium">
              Rahul D, 28 yrs, Pune | Software Engineer
            </p>
            <div className="flex gap-3 mt-3">
              <button className="px-4 py-1 border border-orange-500 text-orange-500 rounded-full text-sm hover:bg-orange-500 hover:text-white transition">
                View Profile
              </button>
              <button className="px-4 py-1 border border-gray-400 text-gray-600 rounded-full text-sm hover:bg-gray-100 transition">
                Ignore
              </button>
            </div>
          </div>

          <div className="p-4 border rounded-xl bg-white shadow-sm">
            <p className="text-gray-700 text-sm">
              You’ve received another profile interest.
            </p>
            <p className="text-gray-600 text-sm mt-2 font-medium">
              Amit S, 30 yrs, Mumbai | Doctor
            </p>
            <div className="flex gap-3 mt-3">
              <button className="px-4 py-1 border border-orange-500 text-orange-500 rounded-full text-sm hover:bg-orange-500 hover:text-white transition">
                View Profile
              </button>
              <button className="px-4 py-1 border border-gray-400 text-gray-600 rounded-full text-sm hover:bg-gray-100 transition">
                Ignore
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotificationPanel;
