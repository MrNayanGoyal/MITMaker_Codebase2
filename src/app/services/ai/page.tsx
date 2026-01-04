"use client"
//import { useEffect, useState } from "react";
import { Header } from "@/app/components/Header";

export default function Home() {
  /* const [top, setTop] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 500) {
      setTop(false);
    } else {
      setTop(true);
    }

    setScrollY(currentScrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollY]); */

  return (
    <main className="">
      <Header bg={"bg-white"}/>

      <div className="h-[75vh] w-[100%] bg-[url('/aibg.png')] bg-no-repeat bg-cover bg-fixed bg-center">
        <div className="absolute top-[14rem] left-[16rem] w-[40%]">
          <h2 className="text-[3rem] text-[#34A0D8] [text-shadow:4px_4px_8px_rgba(0,0,0,0.8)]"><b>Orcatech</b></h2>
          <h1 className="text-[5rem] leading-[5.5rem] text-left z-0 [text-shadow:4px_4px_8px_rgba(0,0,0,0.8)] text-white">
            <b>Artificial Intelligence Solutions</b>
          </h1>
        </div>
      </div>
      
      <div className="bg-[#ece4da] flex flex-col justify-center">
      <div className="px-[1rem] md:pb-[3.75rem] md:px-[8rem] md:pt-[6.25rem] flex flex-col items-center bg-[#ece4da]">
          <h1 className="text-[2rem] md:text-[3rem] font-bold">Artificial Intelligence</h1>
          <div className="flex flex-col md:flex-row gap-7 items-center justify-center pt-10">
            <img src="/consult.png" alt="Consulting" className="w-[80%] md:w-[40%] h-full"/>
            <p className="w-full md:w-[40%] text:[1rem] lg:text-[1.5rem] text-center md:text-left leading-[3rem] text-[#606060]">
            Empower your business with cutting-edge solutions! Our technology consulting firm specializes in optimizing IT infrastructure, streamlining operations, and implementing innovative digital strategies. From cloud computing to AI-driven analytics, we help businesses leverage technology for sustainable growth and efficiency. Let&apos;s transform your vision into reality.            
            </p>
          </div>
        </div>
        <button className="text-[3rem] text-center bg-[#523d35] rounded-3xl px-[4rem] py-[1rem] hover:px-[8rem] hover:py-[2rem] hover:shadow-2xl transition-all mx-auto text-[#ece4da] mb-[3rem]" onClick={() => {
          // Action here
        }}>
          <b>Book Now!</b>
        </button>

        <div className="px-[1rem] md:pb-[3.75rem] md:px-[4rem] py-[2rem] flex flex-col items-center bg-white">
          <h1 className="text-[2rem] md:text-[3rem] font-bold">Case Studies</h1>
          <div className="flex flex-col gap-7 items-center justify-center pt-10 w-[80%]">
            <div className="w-[100%] bg-[url('/potato-bus.png')] bg-no-repeat bg-cover bg-center rounded-[2rem] p-[4rem]">
              <div className="flex flex-col gap-2 bg-[#ffffffBA] rounded-[2rem] p-[3rem] w-[30%]">
                <h3 className="text-[2rem] md:text-[3rem] font-bold leading-[3.5rem]">Potato Business</h3>
                <p className="text-[1rem]"><span className="text-[#505050]">Done June 9th, 2020</span><br/><br/>Optimized the potato business, from growing to cutting and processing.</p>
                <a><h2 className="text-[1.5rem] hover:font-bold underline-animation">Learn More</h2></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
