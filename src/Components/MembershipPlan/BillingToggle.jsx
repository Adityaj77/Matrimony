import React from "react";

const BillingToggle = ({ billing, setBilling }) => {
  const baseClasses = "px-4 py-1 rounded-full text-sm font-semibold";

  return (
    <div className="flex justify-center items-center space-x-4 mb-10">
      <button
        type="button"
        className={`${baseClasses} ${
          billing === "monthly" ? "bg-[#FF7A00] text-white" : "bg-gray-200 text-gray-700"
        }`}
        onClick={() => setBilling("monthly")}
      >
        Monthly
      </button>
      <button
        type="button"
        className={`${baseClasses} flex items-center gap-2 ${
          billing === "yearly" ? "bg-[#FF7A00] text-white" : "bg-gray-200 text-gray-700"
        }`}
        onClick={() => setBilling("yearly")}
      >
        Yearly
        <span className="text-xs bg-white text-[#FF7A00] px-2 py-[2px] rounded-full">
          Save 20%
        </span>
      </button>
    </div>
  );
};

export default BillingToggle;

