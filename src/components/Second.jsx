import React from "react";

export const Second = ({ filter, setFilter }) => {
  return (
    <div className="flex  gap-3 mb-4">
      <button
        onClick={() => setFilter("all")}
        className={`px-4 py-2 h-8 w-9 flex justify-center items-center text-xs rounded-lg ${
          filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        className={`px-4 py-2 h-8 w-15 flex justify-center items-center text-xs rounded-lg ${
          filter === "active" ? "bg-blue-500 text-white" : "bg-gray-200"
        }`}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`px-4 py-2 h-8 w-22 flex justify-center items-center text-xs rounded-lg ${
          filter === "completed" ? "bg-blue-500 text-white" : "bg-gray-200"
        }`}
      >
        Completed
      </button>
    </div>
  );
};
