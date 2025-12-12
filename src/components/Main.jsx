import { useState } from "react";
import { Task } from "@/components/Task";
import { Second } from "@/components/Second";
import { Lister } from "./Lister";
import { Footer } from "@/components/Footer";

export const Main = () => {
  const [todoList, setTodoList] = useState([]);
  const [filter, setFilter] = useState("all");

  const filteredList = todoList.filter((item) => {
    if (filter === "active") return !item.isDone;
    if (filter === "completed") return item.isDone;
    return true;
  });

  const deleteTask = (id) => {
    setTodoList(todoList.filter((task) => task.id !== id));
  };
  const deleteCom = () => {
    setTodoList(todoList.filter((task) => !task.isDone));
    if (setTodoList.length === 0) {
      alert("Are you sure you want to clear all completesd tasks! ");
      return;
    }
    alert(`Are you sure you want to clear all completesd tasks`);
    setTodoList(todoList.filter((task) => !task.isDone));
  };
  const toggleCompleted = (id) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, isDone: !item.isDone } : item
      )
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white pt-5 p-4 flex flex-col rounded-md shadow-xl w-[377px] text-center">
        <h1 className="text-xl font-bold mb-6">To-Do List</h1>

        <Task setTodoList={setTodoList} />

        <Second filter={filter} setFilter={setFilter} />
        <Lister
          todoList={filteredList}
          deleteTask={deleteTask}
          toggleCompleted={toggleCompleted}
        />

        {todoList.length > 0 && (
          <div className=" mt-6 flex items-center justify-between">
            <div className=" text-sm flex text-gray-600">
              {`${todoList.filter((task) => task.isDone).length} of ${
                todoList.length
              } tasks completed`}
            </div>
            <div className="flex justify-center">
              <button
                onClick={deleteCom}
                className=" text-red-600 text-sm justify-center rounded-md flex items-center "
              >
                Clear Completed
              </button>
            </div>
          </div>
        )}
        <Footer />
      </div>
    </div>
  );
};
