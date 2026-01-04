"use client"
import { useState } from "react";
import Popover from "./Popover";

interface HeaderProps {
    bg: string,
}

export function Header({bg}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  return (
      <nav className={"z-50 fixed top-0 flex flex-row w-[100vw] justify-between px-[0.75rem] py-[0.5rem] md:px-[5rem] md:py-[1rem] items-center transition-all duration-[300ms] " + bg + " fade-in"}>
        <a href="/" className="flex flex-row items-center">
          <div className="h-[100%]">
            <img src="/logos/logo.png" alt="Lawyer" className="align-middle md:h-[2.5rem] h-[1.5rem]"/>
          </div>
          <h1 className="ml-2 text-[1.5rem] font-bold">Top Quality Consulting</h1>
        </a>

        <div className="absolute left-1/2 transform -translate-x-1/2 flex flex-row items-center gap-8 md:flex hidden">
          <Popover content={
            <div className="bg-[#ffffff] p-3 rounded-xl w-[10rem] flex flex-col gap-2 border-2 border-black">
              <p className="text-[1rem] underline-animation w-fit">Blog</p>
              <p className="text-[1rem] underline-animation w-fit">Case Studies</p>
            </div>
          }>
              <p className="mr-2 text-[1.5rem] font-bold">Resources</p>
          </Popover>
          <Popover content={
            <div className="bg-[#ffffff] p-3 rounded-xl w-[15rem] flex flex-col gap-2 border-2 border-black">
              <a href="/services/ai"><p className="text-[1rem] underline-animation w-fit">Artificial Intelligence</p></a>
              <p className="text-[1rem] underline-animation w-fit">Business Applications</p>
              <p className="text-[1rem] underline-animation w-fit">Cloud Services</p>
              <p className="text-[1rem] underline-animation w-fit">Infrastructure</p>
              <p className="text-[1rem] underline-animation w-fit">Cybersecurity</p>
            </div>
          }>
              <p className="mr-2 text-[1.5rem] font-bold">Solutions</p>
          </Popover>
        </div>

        <div className="flex flex-row items-center gap-8">
          <button className="bg-[#523d35] py-2 px-4 rounded-lg text-white font-bold text-[1rem] hover:bg-white hover:text-[#523d35] transition-all">Contact</button>
        </div>

        <button onClick={toggleMenu} className="inline-flex items-center justify-center p-2 text-sm md:hidden text-white" aria-controls="navbar-hamburger" aria-expanded="false">
          <span className="sr-only">Open main menu</span>
          <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
          </svg>
        </button>

        <div className={`fixed top-0 right-0 h-full w-64 bg-black shadow-lg flex flex-col items-start gap-7 p-4 transform ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          } transition-transform duration-300 md:hidden`}>
          <button onClick={toggleMenu} className="self-end text-2xl font-bold hover:text-red-600">
            &times;
          </button>
        </div>
      </nav>
  )
}