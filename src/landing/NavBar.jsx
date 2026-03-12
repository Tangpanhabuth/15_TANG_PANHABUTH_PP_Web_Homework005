"use client"

import React from "react"
import SortItemCompoent from "@/components/SortItemCompoent"
import ReverseSort from "@/components/ReverseSort"
import { BookmarkCheck } from "lucide-react"

export default function NavBar({ listSort, setListSort }) {

  return (
    <div className="flex justify-between">

      <button className="p-3 bg-cyan-200 rounded-3xl w-20">
        Back
      </button>

      <div className="flex gap-4 text-white justify-center">

        {/* <BookmarkCheck /> */}
        <SortItemCompoent
          listSort={listSort}
          setListSort={setListSort}
        />
        <ReverseSort 
         listSort={listSort}
        setListSort={setListSort}
        />

      </div>

    </div>
  )
}