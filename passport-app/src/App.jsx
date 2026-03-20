import React, { useState } from "react";

export default function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: "", dob: "", city: "" });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-blue-200 flex items-center justify-center">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md transition-all duration-300">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Passport Application
        </h1>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          ></div>
        </div>

        <p className="text-center text-sm text-gray-500 mb-4">
          Step {step} of 4
        </p>

        {/* Step 1 */}
        {step === 1 && (
          <div className="animate-fadeIn">
            <h2 className="font-semibold mb-3 text-lg">Personal Info</h2>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full border rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
            />
            <input
              type="date"
              name="dob"
              className="w-full border rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
            />
            <button
              onClick={nextStep}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg w-full transition"
            >
              Next
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div>
            <h2 className="font-semibold mb-3 text-lg">Address</h2>
            <input
              type="text"
              name="city"
              placeholder="City"
              className="w-full border rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={handleChange}
            />
            <div className="flex justify-between">
              <button
                onClick={prevStep}
                className="text-gray-600 hover:text-black"
              >
                Back
              </button>
              <button
                onClick={nextStep}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div>
            <h2 className="font-semibold mb-3 text-lg">Upload Document</h2>
            <input
              type="file"
              className="mb-4 w-full border p-2 rounded-lg"
            />
            <div className="flex justify-between">
              <button
                onClick={prevStep}
                className="text-gray-600 hover:text-black"
              >
                Back
              </button>
              <button
                onClick={nextStep}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 4 */}
        {step === 4 && (
          <div>
            <h2 className="font-semibold mb-3 text-lg">Confirmation</h2>
            <div className="bg-gray-100 p-4 rounded-lg mb-4">
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>DOB:</strong> {formData.dob}</p>
              <p><strong>City:</strong> {formData.city}</p>
            </div>
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg w-full transition">
              Submit Application
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
