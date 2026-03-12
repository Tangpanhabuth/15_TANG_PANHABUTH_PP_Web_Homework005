import Image from "next/image";

import Header from "../landing/Header";
import Sidebar from "@/landing/Sidebar";
import CardRender from "../components/CardRender";
import NavBar from "@/landing/NavBar";

export default function Home() {
  return (
    <div>
      <Header />
    
    <section>
          <div className='flex bg-red w-100% h-75 gap-5 mt-10 justify-center'> 
                <Sidebar />
         <div className=' w-[75%] h-auto rounded-2xl '>
             {/* <NavBar /> */}

              <div className="flex flex-col gap-3">
                <CardRender />
              </div>
            </div>
          </div>
        </section>
    </div>
  );
}
