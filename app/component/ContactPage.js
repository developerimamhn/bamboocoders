'use client';

import { useRef, useState } from "react";

export default function Contact() {
  const formRef = useRef(null);
  const [resultMessage, setResultMessage] = useState("");
  const [resultColor, setResultColor] = useState("text-gray-400");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResultMessage("Please wait...");
    setResultColor("text-gray-400");

    const formData = new FormData(formRef.current);
    const object = {};
    formData.forEach((value, key) => {
      object[key] = value;
    });
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      });

      const data = await response.json();

      if (response.status === 200) {
        setResultMessage(data.message);
        setResultColor("text-green-500");
      } else {
        setResultMessage(data.message || "Something went wrong!");
        setResultColor("text-red-500");
      }
    } catch (error) {
      console.error(error);
      setResultMessage("Something went wrong!");
      setResultColor("text-red-500");
    }

    formRef.current.reset();
    setTimeout(() => setResultMessage(""), 5000);
  };

  return (
    <div className="flex items-center min-h-screen bg-translate">
      <div className="container mx-auto">
        <div className="max-w-md mx-auto my-10 bg-translate p-5 rounded-md shadow-sm">
          <div className="text-center">
            <h1 className="my-3 text-3xl font-semibold text-gray-100">
              Contact Us
            </h1>
            <p className="text-gray-400">
              Fill up the form below to send us a message.
            </p>
          </div>
          <div className="m-7">
            <form ref={formRef} onSubmit={handleSubmit}>
              <input
                type="hidden"
                name="access_key"
                value="78b03c3e-98d8-4419-a042-df8f87bce280"
              />
              <input
                type="hidden"
                name="subject"
                value="New Submission from Web3Forms"
              />
              <input type="checkbox" name="botcheck" style={{ display: "none" }} />

              <div className="mb-6">
                <label className="block mb-2 text-sm text-gray-400">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  required
                  className="w-full px-3 py-2 h-12 rounded-sm placeholder-gray-500 text-gray-900 bg-gray-100 text-sm focus:outline-none"
                />
              </div>

              <div className="mb-6">
                <label className="block mb-2 text-sm text-gray-400">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  required
                  className="w-full px-3 py-2 h-12 rounded-sm placeholder-gray-500 text-gray-900 bg-gray-100 text-sm focus:outline-none"
                />
              </div>

              <div className="mb-6">
                <label className="block mb-2 text-sm text-gray-400">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  placeholder="+1 (555) 1234-567"
                  required
                  className="w-full px-3 py-2 h-12 rounded-sm placeholder-gray-500 text-gray-900 bg-gray-100 text-sm focus:outline-none"
                />
              </div>

              <div className="mb-6">
                <label className="block mb-2 text-sm text-gray-400">
                  Your Message
                </label>
                <textarea
                  rows="5"
                  name="message"
                  placeholder="Your Message"
                  required
                  className="w-full px-3 py-2 rounded-sm placeholder-gray-500 text-gray-900 bg-gray-100 text-sm focus:outline-none"
                />
              </div>

              <div className="mb-6">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 inline-block text-white hover:text-indigo-100 py-4 px-4 rounded-sm focus:outline-none"
                >
                  Send Message
                </button>
              </div>

              {resultMessage && (
                <p className={`text-base text-center ${resultColor}`}>
                  {resultMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
