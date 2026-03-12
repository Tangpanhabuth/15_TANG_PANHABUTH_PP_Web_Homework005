"use client"

import { useState } from "react"
import { items } from "@/app/items"

export default function SortItemComponent({ listSort, setListSort }) {

  const [sorted, setSorted] = useState(false)
  const sortAz = () => {
    if (!sorted) {
      const sortedList = [...listSort].sort((a, b) =>
        a.item_name.localeCompare(b.item_name)
      )
      setListSort(sortedList)
      setSorted(true)

    } else {
      setListSort(items)
      setSorted(false)
    }
  }

  return (
  <button onClick={sortAz} className="text-white">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-az-icon lucide-arrow-up-a-z"><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/><path d="M20 8h-5"/><path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10"/><path d="M15 14h5l-5 6h5"/></svg>
  </button>
  )
}