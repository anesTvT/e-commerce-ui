// components/Confirmation.tsx
"use client";

import React, { useState } from "react";
import ComboBox from "./ComboBoc";
import { Toaster, toast } from "sonner";

export default function Confirmation() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [wilaya, setWilaya] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate
    if (!fullName || !email || !wilaya) {
      toast.error("Please fill the required fields!");
      return;
    }

    // All good
    toast.success("Submission successful!");

    console.log({ fullName, email, phone, wilaya });
  };

  return (
    <>
      {/* Only ONE toaster in the whole component */}
      

      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-xl bg-white dark:bg-gray-800  rounded-lg shadow-md p-6 md:p-8"
        >
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-white text-center">
            Enter Your Confirmation Details
          </h1>

          <div className="mt-6 grid grid-cols-1 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-mediumtext-gray-800 dark:text-white
              
              ">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-2 block w-full rounded-md border-gray-300 shadow-sm p-2"
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-800 dark:text-white">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 block w-full rounded-md border-gray-300 shadow-sm p-2"
                placeholder="you@example.com"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-800 dark:text-white">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-2 block w-full rounded-md border-gray-300 shadow-sm p-2"
                placeholder="+213 5x xx xx xx"
              />
            </div>

            {/* Wilaya */}
            <div>
              <label className="block text-sm font-medium text-gray-800 dark:text-white">Wilaya</label>
              <div className="mt-2">
                <ComboBox onChange={(v: string) => setWilaya(v)} />
              </div>
            </div>
          </div>

          {/* Bottom Buttons */}
          <div className="mt-6 flex flex-col md:flex-row md:justify-between gap-3">
            {/* Wilaya Preview */}
            <div className="text-sm text-gray-600">
              {wilaya ? (
                <span>Selected Wilaya: <strong>{wilaya}</strong></span>
              ) : (
                <span>No wilaya selected</span>
              )}
            </div>

            <div className="flex gap-2">
              {/* Reset */}
              <button
                type="button"
                onClick={() => {
                  setFullName("");
                  setEmail("");
                  setPhone("");
                  setWilaya("");
                  toast("Fields reset");
                }}
                className="px-4 py-2 rounded-md border border-gray-300"
              >
                Reset
              </button>

              {/* Submit */}
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
              >
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
