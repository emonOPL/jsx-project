import React from "react";

export default function Button({ btnName, btnFunction }) {
  return (
    <div>
      <button
        className="border border-black px-4 py-2 bg-amber-100 rounded-full cursor-pointer hover:bg-amber-200"
        onClick={btnFunction}
      >
        {btnName}
      </button>
    </div>
  );
}
