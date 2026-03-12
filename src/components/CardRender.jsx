"use client"

import { useState } from "react"
import { items } from "@/app/items"
import { Card } from "./Card"
import NavBar from "@/landing/NavBar"

export default function CardRender() {

  const [listSort, setListSort] = useState(items)

  return (
    <div>

      <NavBar
        listSort={listSort}
        setListSort={setListSort}
      />

      {listSort.map((card) => (
        <Card
          key={card.id}
          data={card}
        />
      ))}

    </div>
  )
}