import React from "react";

export default function Sidebar() {
  return (
    <div className="bg-cyan-100 w-[15%] h-fit gap-3 rounded-2xl flex flex-col p-5">
      <h2 className="text-slate-500">MENU</h2>

      <button className="cursor-pointer text-sm w-100% bg-slate-600 p-3 hover:bg-slate-700 rounded-xl text-left text-slate-200">
        Overview
      </button>
      <button className="cursor-pointer text-sm w-100% bg-slate-600 p-3 hover:bg-slate-700 rounded-xl text-left text-slate-200">
        items
      </button>
      <button className="cursor-pointer text-sm w-100% bg-slate-600 p-3 hover:bg-slate-700 rounded-xl text-left text-slate-200">
        Orders
      </button>
      <button className="cursor-pointer text-sm w-100% bg-slate-600 p-3 hover:bg-slate-700 rounded-xl text-left text-slate-200">
        Customer
      </button>
      <button className="cursor-pointer text-sm w-100% bg-slate-600 p-3 hover:bg-slate-700 rounded-xl text-left text-slate-200">
        Sittings
      </button>
    </div>
  );
}
