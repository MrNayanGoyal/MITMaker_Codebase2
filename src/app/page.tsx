"use client"
import { Footer } from "./components/Footer";
// import { useEffect, useState } from "react";
import { Header } from "./components/Header";

const testimonials = [
  {
    name: "Patrick R",
    quote: `Fantastic! Tim turned my car around in less than 24 hours. I brought my BMW in last minute cause I failed at DIY repair. He went above and beyond, did extra work fast and for way less than I expected it to cost. Knows BMW like he built them himself. Anyone with a BMW should go here. Thanks Tim!`,
    link: "https://g.co/kgs/VzWmpVv",
  },
  {
    name: "Pouyan F",
    quote: `I went in looking to get an estimate on some parts for my e46 and tim helped me find the prices for the parts and gave me some tips and pointers on how of replace the parts and also he told me to check for some common problem that happen. very helpful. 100% satisfaction and customer service.`,
    link: "https://g.co/kgs/hKSaqbu",
  },
  {
    name: "Rob N",
    quote: `Tim has all the great qualities that I look for when having to deal with auto repairs. He is extremely honest and his level of knowledge (30 years in business) and customer service is top notch. He is very enjoyable to talk with about what may be happening with your automobile.`,
    link: "https://g.co/kgs/nMQVLvJ",
  },
]

const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam consequat metus eget vulputate fringilla."

const services = [
  {
    img: "/icons/ai-icon.png",
    service: "Artificial Intelligence",
    desc: lorem,
    slug: "/services/ai"
  },
  {
    img: "/icons/cybersec-icon.png",
    service: "Cybersecurity",
    desc: lorem,
    slug: "/"
  },{
    img: "/icons/bus-icon.png",
    service: "Business Applications",
    desc: lorem,
    slug: "/"
  },{
    img: "/icons/infra-icon.png",
    service: "Infrastructure",
    desc: lorem,
    slug: "/"
  },{
    img: "/icons/cloud-icon.png",
    service: "Cloud Services",
    desc: lorem,
    slug: "/"
  },
]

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
      <Header bg={"bg-white shadow-lg"}/>

      <div className="h-[100vh] w-[100%] bg-[url('/background.png')] bg-no-repeat bg-cover bg-fixed bg-center fade-in">
        <h1 className="text-white absolute text-[5rem] top-[13rem] left-[16rem] w-[40%] leading-[5.5rem] text-left z-0 [text-shadow:4px_4px_8px_rgba(0,0,0,0.8)]">
          <b>Empower Your Business with Next-Gen Technology Solutions</b>
        </h1>
        <button className="text-white absolute text-[3rem] bottom-[10rem] left-[16rem] text-center z-0 bg-[#0085FF] rounded-3xl px-[2rem] py-[1rem] hover:shadow-2xl transition-all" onClick={() => {
          // Action here
        }}>
          <b>Book Now!</b>
        </button>
      </div>
      
      <div className="">
        <div className="px-[1rem] md:pb-[3.75rem] md:px-[8rem] md:pt-[6.25rem] flex flex-col items-center bg-[#ece4da]">
          <h1 className="text-[2rem] md:text-[3rem] font-bold">Top Quality Consulting</h1>
          <div className="flex flex-col md:flex-row gap-7 items-center justify-center pt-10">
            <img src="/consult.png" alt="Consulting" className="w-[80%] md:w-[40%] h-full"/>
            <p className="w-full md:w-[40%] text:[1rem] lg:text-[1.5rem] text-center md:text-left leading-[3rem] text-[#606060]">
            Empower your business with cutting-edge solutions! Our technology consulting firm specializes in optimizing IT infrastructure, streamlining operations, and implementing innovative digital strategies. From cloud computing to AI-driven analytics, we help businesses leverage technology for sustainable growth and efficiency. Let&apos;s transform your vision into reality.            
            </p>
          </div>
        </div>

        <div className="w-[100%] flex flex-col items-center py-[6rem] px-[8rem] bg-[#efefe9]">
          <h2 className="text-[2rem] md:text-[3rem] text-center mb-[3rem]"><b>Services</b></h2>
          <div className="w-full flex flex-wrap gap-8 items-center justify-center items-stretch">
            {services.map((service, index) => (
              <div key={index} className="flex flex-col items-left gap-4 w-[18%] bg-white rounded-3xl p-8 shadow-lg transition-all hover:-translate-y-2.5 hover:scale-[1.02] hover:shadow-xl hover:border-primary duration-300" onClick={ () => window.location.href = `${service.slug}` }>
                <img src={service.img} alt={service.service} className="w-20"></img>
                <b><h4 className="text-[1.5rem] text-left leading-[1.8rem]">{service.service}</h4></b>
                <div className="text-[1rem] text-[#505050]">{service.desc}</div>
                <a href="/services/ai" className="text-bold underline-animation w-fit mt-auto">Learn More →</a>
              </div>
            ))}
          </div>
        </div>

        <div className="w-[100%] flex flex-col items-center p-[6rem] bg-[#ece4da]">
          <h2 className="text-[2rem] md:text-[3rem] text-center"><b>What Our Customers Say</b></h2>
          <div className="w-full flex flex-row py-[4rem] gap-[1.5rem] overflow-hidden">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white shadow-lg rounded-3xl hover:shadow-2xl flex flex-col py-[2rem] px-[2rem] gap-[2rem] w-[30vw] justify-between">
                <p className="text-[1rem] text-black leading-[1.5rem]">{ testimonial.quote }</p>
                <div className="flex flex-row place-content-between">
                  <div className="flex flex-col gap-[0.75rem]">
                    <h3 className="text-[1rem] text-black leading-[1.5rem]"><b>{ testimonial.name }</b></h3>
                    <img src="/icons/five-stars.png" alt="five stars" className="h-5"/>
                  </div>
                  <img src="/icons/google.png" alt="google"  className="h-15" onClick={() => {
                    window.open(testimonial.link, '_blank');
                  }}/>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="px-[1rem] md:pb-[3.75rem] md:px-[4rem] md:pt-[6.25rem] flex flex-col items-center bg-[#ffffff]">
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

      <Footer/>
    </main>
  );
}
