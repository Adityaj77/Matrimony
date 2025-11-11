import React, { useState } from "react";
import BillingToggle from "./BillingToggle";
import PlanCard from "./PlanCard";
import FAQSection from "./FAQSection";

const MembershipPlans = () => {
  const [billing, setBilling] = useState("monthly");

  const plans = [
    { name: "Basic", price: 15, features: ["Access up to 50 profiles", "Message via platform", "Basic search filters", "Public visibility", "Standard support"] },
    { name: "Premium", price: 39, tag: "Most Popular", features: ["Unlimited profile access", "Advanced matchmaking filters", "Priority search visibility", "Profile verification badge", "Dedicated relationship manager", "Video call feature", "24/7 premium support"] },
    { name: "Elite", price: 79, features: ["Everything in Premium", "Exclusive matchmaking assistance", "Personalized recommendations", "Access to elite community", "Enhanced privacy controls"] },
    { name: "Platinum", price: 159, features: ["24/7 personal relationship manager", "Direct meeting coordination", "Exclusive verified circle", "Premium support anytime", "Success guarantee"] },
  ];

  const faqs = [
    { question: "How do I upgrade my membership?", answer: "You can upgrade your membership anytime by visiting the Membership Plans page and selecting your desired plan." },
    { question: "Can I cancel my membership anytime?", answer: "Yes, you can cancel anytime. Your premium features remain active until the end of your billing period." },
    { question: "What payment methods do you accept?", answer: "We accept all major credit/debit cards, UPI, net banking, and digital wallets." },
    { question: "Is my personal information secure?", answer: "Absolutely. We use industry-standard encryption and security measures to protect your data." },
    { question: "What happens after my membership expires?", answer: "After expiration, your account reverts to Free plan. Premium features will be disabled until renewal." },
    { question: "Do you offer refunds?", answer: "Yes, we offer a 7-day money-back guarantee for all paid plans." },
  ];

  return (
    <div className="bg-[#FFF9F5] min-h-screen text-gray-800">
      <section className="text-center py-12 px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FF7A00] mb-2">
          Choose Your Perfect Plan
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto mb-6">
          Choose the perfect plan for your journey to true love. All premium
          plans include advanced features to help you connect faster.
        </p>

        <BillingToggle billing={billing} setBilling={setBilling} />

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} billing={billing} />
          ))}
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
};

export default MembershipPlans;
