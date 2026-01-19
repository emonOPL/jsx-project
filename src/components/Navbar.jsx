import React from "react";

export default function Navbar({ name }) {
  //   const { name } = props;
  return (
    <div className="bg-blue-200 py-4 sticky top-0 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1>This is navbar</h1>
        <h2>Welcome, {name}</h2>
      </div>
    </div>
  );
}
