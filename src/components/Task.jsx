import React, { useState } from "react";

export const Task = ({ setTodoList }) => {
  const [task, setInput] = useState("");

  const handleChange = (event) => {
    setInput(event.target.value);
  };

  const handdlesubmit = () => {
    const newTask = {
      value: task,
      id: Date.now(),
      isDone: false,
    };

    setTodoList((list) => [newTask, ...list]);
    setInput("");
  };

  return (
    <div className="flex  gap-3 mb-6">
      <input
        value={task}
        onChange={handleChange}
        className="flex-1 pl-4  w-120 h-10 border  rounded-md focus:outline-none focus:ring focus:ring-blue-300"
        placeholder="Add a new task..."
      />
      <button
        onClick={handdlesubmit}
        className="px-6 py-3  h-10 w-[59px] bg-blue-500 text-white rounded-xl font-semibold flex justify-center items-center hover:bg-blue-700 transition"
      >
        Add
      </button>
    </div>
  );
};
