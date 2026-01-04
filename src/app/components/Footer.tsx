"use client"

export function Footer() {
  return (
    <div className="px-[0.75rem] py-[0.75rem] md:px-[6.25rem] md:py-5 bg-black h-[4rem] md:h-auto text-white">
      <div className="flex flex-row w-full mb-4 gap-[12rem] justify-center">
        <div className="flex flex-col gap-2 text-[1rem]">
          <h3 className="font-bold">Resources</h3>
          <a className="underline-animation w-fit">Blog</a>
          <a className="underline-animation w-fit">Case Studies</a>
        </div>
        <div className="flex flex-col gap-2 text-[1rem]">
          <h3 className="font-bold">Solutions</h3>
          <a className="underline-animation w-fit">Artificial Intelligence</a>
          <a className="underline-animation w-fit">Business Applications</a>
          <a className="underline-animation w-fit">Cloud Services</a>
          <a className="underline-animation w-fit">Infrastructure</a>
          <a className="underline-animation w-fit">Cyber Security</a>
        </div>
      </div>
      <div className="flex flex-row w-[100%] justify-between">
        <div className="flex flex-row items-center">
            <div className="h-[1rem] md:h-[2rem]">
              <img src="/logos/logo.png" alt="Top Construction" className="align-middle md:h-[2rem] h-[1rem] rounded-full"/>
            </div>
            <h1 className="text-left h-[fit-content] text-[1.25rem] leading-[1.25rem] md:text-[1rem] mx-2 font-bold">Top Quality Consulting</h1>
        </div>
        <button onClick={() => {
            window.location.href = "mailto:";
          }} className="text-[1rem] bg-[#523d35] text-white px-[1.5rem] md:px-[2rem] rounded-2xl hover:scale-110 transform transition-transform duration-300">
          Contact
        </button>
      </div>
      <div className="flex flex-row items-center mt-2">
        <p className="text-[0.75rem] mx-auto">© 2025 Top Quality Consulting by <a href="https://ngexwebworks.com" className="underline">NGEX Webworks</a> | All rights reserved</p>
      </div>
    </div>
  )
}