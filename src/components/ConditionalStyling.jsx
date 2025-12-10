import React, { useState } from "react";

const ConditionalStyling = () => {
  const [active, setActive] = useState(false);

  return (
    <div className="border border-gray-500 p-4 mb-3">
      <h3 className="font-semibold mb-2">Conditional Styling</h3>

      <div className="mb-2">
        Status Buttons:
        <button className="bg-green-600 text-white px-2 py-1 rounded ml-2">
          Success
        </button>
        <button className="bg-red-600 text-white px-2 py-1 rounded ml-2">
          Error
        </button>
        <button className="bg-gray-600 text-white px-2 py-1 rounded ml-2">
          Loading
        </button>
      </div>

      <div className="mb-2">
        Toggle Box:
        <button
          className={`ml-2 px-3 py-1 rounded ${
            active ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-800"
          }`}
          onClick={() => setActive(!active)}
        >
          Click me to toggle active state
        </button>
      </div>

      <p>Current state: {active ? "Active" : "Inactive"}</p>
    </div>
  );
};

export default ConditionalStyling;