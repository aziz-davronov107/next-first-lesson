"use client";
import { useState } from "react";
import { regions } from "../store/location-data";

function Contact() {
  const [region, setRegion] = useState<string>("");
  const [discript, setDiscript] = useState<string>("");

  const selectedRegion = regions.find((el) => el.name === region);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-6">
        <h2 className="text-2xl font-bold text-center text-gray-800">Aloqa uchun ma'lumot</h2>

        {/* Region Select */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="region" className="text-gray-700 font-medium">
            Viloyatni tanlang
          </label>
          <select
            id="region"
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              setDiscript(""); // region o'zgarsa discriptni tozalaymiz
            }}
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled>-- Viloyatni tanlang --</option>
            {regions.map((el) => (
              <option key={el.name} value={el.name}>
                {el.name}
              </option>
            ))}
          </select>
        </div>

        {/* Discript Select */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="discript" className="text-gray-700 font-medium">
            Shahar yoki tuman
          </label>
          <select
            id="discript"
            value={discript}
            onChange={(e) => setDiscript(e.target.value)}
            disabled={!region}
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          >
            <option value="" disabled>
              {region ? "-- Shahar yoki tuman tanlang --" : "Avval viloyatni tanlang"}
            </option>
            {selectedRegion?.discript.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default Contact;
