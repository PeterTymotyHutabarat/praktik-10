import React from "react";

const TailwindCSS = () => {
  return (
    <div className="border border-indigo-400 bg-indigo-100 p-4 mb-3">
      <h3 className="mb-2 font-semibold">Tailwind CSS</h3>
      <button className="bg-indigo-600 text-white px-3 py-1 rounded mr-1">
        Tailwind Button
      </button>
      <button className="bg-pink-500 text-white px-3 py-1 rounded">
        Another Button
      </button>
      <p className="mt-2">Styled with Tailwind CSS utility classes</p>
    </div>
  );
};

export default TailwindCSS;