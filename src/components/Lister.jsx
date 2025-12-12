import React from "react";

export const Lister = ({ todoList, deleteTask, toggleCompleted }) => {
  return (
    <div className="task-item flex-col flex justify-between  w-[345px] items-center rounded-md">
      {todoList.length === 0 ? (
        <p className="text-gray-400 text-sm text-center mt-4">
          No tasks yet. Add one above!
        </p>
      ) : (
        todoList.map((item) => (
          <div
            key={item.id}
            className="flex bg-gray-50 rounded-md w-86 items-center gap-20 mb-2"
          >
            <div className="flex items-center gap-3  p-4 flex-1">
              <input
                type="checkbox"
                checked={item.isDone}
                onChange={() => toggleCompleted(item.id)}
              />
              <span className={item.isDone ? "line-through" : ""}>
                {item.value}
              </span>
            </div>
            <button
              onClick={() => deleteTask(item.id)}
              className="delete-btn text-red-600 h-[30px] py-1.5 px-3 rounded-md  flex items-center"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};
