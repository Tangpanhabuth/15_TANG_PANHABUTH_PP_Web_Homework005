"use client"

import { useState } from "react"
import { items } from "@/app/items"

export default function ReverseSort({ listSort, setListSort }) {
  const [sorted, setSorted] = useState(false)
  const sortZa = () => {
    if (!sorted) {
      const sortedList = [...listSort].sort((a, b) =>
        b.item_name.localeCompare(a.item_name)
      )
      setListSort(sortedList)
      setSorted(true)
    } else {
      setListSort(items)
      setSorted(false)
    }
  }

  return (
  <button onClick={sortZa} className="text-white">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-za-icon lucide-arrow-up-z-a"><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/><path d="M15 4h5l-5 6h5"/><path d="M15 20v-3.5a2.5 2.5 0 0 1 5 0V20"/><path d="M20 18h-5"/></svg>
  </button>
  )
}