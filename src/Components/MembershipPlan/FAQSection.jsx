import React from "react";

const FAQSection = ({ faqs }) => {
  if (!faqs?.length) {
    return null;
  }

  return (
    <section className="max-w-4xl mx-auto py-12 px-4">
      <h3 className="text-center text-2xl font-bold text-[#FF7A00] mb-4">
        Frequently Asked Questions
      </h3>
      <p className="text-center text-gray-600 mb-8">
        Got questions? We’ve got answers. Feel free to contact our support team if you need help.
      </p>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm open:shadow-md transition-all"
          >
            <summary className="font-semibold cursor-pointer text-gray-800">
              {faq.question}
            </summary>
            <p className="mt-2 text-gray-600 text-sm">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;

