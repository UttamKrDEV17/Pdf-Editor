"use client"
import React from "react";
import { useRouter } from "next/navigation";

const ComingSoon = () => {
  const router = useRouter();
  return (
    <div className="h-screen flex flex-col items-center bg-gradient-to-br from-gray-50 to-gray-200 p-10">
      <h3 className="text-3xl md:text-5xl font-bold mb-4 text-gray-800">
        Coming Soon
      </h3>
      <p className="text-lg md:text-2xl text-gray-600 mb-8 text-center max-w-xl">
        We're working hard to bring you this feature. Stay tuned for updates!
      </p>
      <button
        className="px-6 py-2 bg-gray-800 hover:bg-gray-500 text-white rounded-lg shadow-md transition-colors duration-200"
        onClick={() => router.push("/")}
      >
        Go to Home
      </button>
    </div>
  );
};

export default ComingSoon;
