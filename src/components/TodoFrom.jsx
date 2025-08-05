import React, { useState } from "react";
import { MdDelete } from "react-icons/md";
const TodoFrom = () => {
  const [Value, setValue] = useState("");
  const [getData, setGetData] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Value.trim() === "") return;

    // Add task
    setGetData((prevData) => [...prevData, Value]);
    setValue(""); // Clear input
  };

  const DelateTask = (index) => {
    let filterdata = getData.filter((curElm, id) => {
      return id != index;
 
    });
    setGetData(filterdata)
  };
  return (
    <div>
      <h1 className="text-white font-bold md:text-5xl flex text-4xl justify-center items-center">
        Todo List App
      </h1>{" "}
      <br />
      <form onSubmit={handleSubmit} className="mt-0 flex gap-2 ">
        <input
          className="  w-[220px] sm:w-[240px] md:w-[250px] lg:w-[300px] indent-3 text-left bg-white rounded border border-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 text-[19px] outline-none text-black leading-8 transition-colors duration-200 ease-in-out"
          type="text"
          value={Value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="What is the task today?"
        />

        <button
          type="submit"
          className="w-[100px] h-12 rounded-[5px] bg-red-500 text-white text-[19px] hover:opacity-90 transition-opacity"
        >
          Add Task
        </button>
      </form>
      <br />
      {/* ✅ Spacing between tasks */}
      <div className="mt-5 flex flex-col items-start gap-5">
        {getData.map((current, index) => (
          <div
            key={index}
            className="text-white indent-2 flex justify-between items-center w-full  "
          >
            <p className="text-white text-2xl  md:text-3xl  whitespace-nowrap overflow-hidden text-ellipsis">
              {current}
            </p>
            <MdDelete
              onClick={() => DelateTask(index)}
              className="text-4xl cursor-pointer "
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoFrom;
