import { useState } from "react";

const faqData = [
  {
    question: "01. What is taxi dispatch software, and how does it work?",
    answer:
      "Taxi dispatch software is a technology solution that helps taxi companies manage their operations more efficiently. It automates the process of dispatching rides to drivers, tracking vehicle locations, and managing customer bookings. By using a taxi dispatch system, businesses can streamline their operations, improve response times, and enhance customer satisfaction.",
  },
  {
    question: "02. How can taxi management software benefit my business?",
    answer:
      "Taxi management software provides a comprehensive solution for handling various aspects of a taxi business, including ride bookings, driver management, and fare calculations. With a Taxi Software Solution, you can improve operational efficiency, reduce errors, and gain valuable insights through data analytics. This leads to better decision-making and ultimately drives business growth.",
  },
  {
    question: "03. Is your taxi dispatch system UK compliant?",
    answer:
      "Yes, our taxi dispatch system is designed to meet the specific regulations and requirements of the UK market. We ensure that our taxi management software adheres to local laws and standards, providing you with a reliable solution for managing your taxi operations while remaining compliant.",
  },
  {
    question: "04. Can I integrate ride-sharing management software with my existing systems?",
    answer:
      "Absolutely! Our ride-sharing management software is built to be flexible and easily integrated with your current systems. This allows you to enhance your existing operations without starting from scratch. Whether you use a taxi dispatch system or other software solutions, our taxi management software can seamlessly connect to create a unified platform for your business.",
  },
  {
    question: "05. What features should I look for in cab software?",
    answer:
      "When choosing cab software, consider features such as real-time GPS tracking, automated dispatching, payment processing, customer management, and reporting tools. Our pre-built taxi dispatch software includes all these essential features and more, providing a comprehensive solution to effectively manage your taxi business.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h4 className="text-3xl font-bold mb-2">
            Frequently <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">Asked Questions</span>
          </h4>
        </div>

        {/* Accordion */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {faqData.map((item, idx) => (
            <div key={idx} className="border rounded-lg overflow-hidden shadow-sm">
              <button
                type="button"
                className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                onClick={() => toggleAccordion(idx)}
              >
                <span className="text-left font-medium">{item.question}</span>
                <span className="text-xl font-bold">
                  {activeIndex === idx ? "−" : "+"}
                </span>
              </button>
              <div
                className={`px-4 pt-0 pb-4 text-gray-600 transition-all duration-300 ${activeIndex === idx ? "block" : "hidden"}`}
              >
                <p className="text-sm">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
