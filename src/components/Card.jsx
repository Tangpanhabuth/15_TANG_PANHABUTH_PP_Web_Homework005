"use client";


import { Bookmark } from "lucide-react";
import React, { useState } from "react";

export const Card = ({ data }) => {
  const [open, isOpen] = useState(false);
  const [saved, setSaved] = useState(data.saved);


  const changeBook = () => {
    setSaved(!saved);
  };

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between bg-slate-800 p-4 rounded-xl hover:bg-slate-700 transition shadow">
        
        <div className="flex items-center gap-4">
          <img
            src={data.image}
            alt={data.item_name}
            className="w-14 h-14 rounded-lg object-cover"
          />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-white font-semibold">{data.item_name}</h2>
              <span className="text-gray-400">${data.item_price}</span>
            </div>
            <p className="text-gray-400 text-sm">{data.item_description}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Bookmark
            onClick={changeBook}
            className={`w-5 h-5 ${
              saved ? "text-yellow-400 fill-yellow-400" : "text-gray-400"
            }`}
          />
          <button
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded-lg"
            onClick={() => isOpen(true)}
          >
            View
          </button>
        </div>
      </div>

      {open && (
        <div className="flex items-center justify-center m-auto  bg-black">
          <dialog
            open
            className="m-auto rounded-2xl p-6 bg-slate-900 text-white w-100"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">Item Details</h2>

              <button
                className="border px-3 py-1 rounded-lg"
                onClick={() => isOpen(false)}
              >
                Close
              </button>
            </div>

            <p>
              <strong>ID:</strong> {data.id}
            </p>
            <p>
              <strong>Name:</strong> {data.item_name}
            </p>
            <p>
              <strong>Price:</strong> ${data.item_price}
            </p>

            <p className="mt-3">
              <strong>Description:</strong>
              <br />
              {data.item_description}
            </p>
          </dialog>
        </div>
      )}
    </div>
  );
};
