import React from 'react'
import Image from "next/image";

export default function Header() {
  return (
    <div>
       <header className="bg-black h-12 w-100% shadow-2xl flex justify-between px-18 items-center">
          <div className="flex">
          <div className=" h-11 w-11 rounded-full border-2 border-cyan-100 overflow-hidden">
            <Image src="/img/profile.webp" alt="image" width={44} height={44} className="object-cover w-full h-full"/>
          </div>
            <h2 className="text-white self-center ml-2">Dashboard</h2>
          </div>
          <input className=' text-sm bg-slate-800 border-blue-900 w-50 p-1 rounded-xl border placeholder-slate-400' placeholder="Text here...">
          </input>
        </header>
    </div>
  )
}
