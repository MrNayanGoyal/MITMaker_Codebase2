"use client";
import { useEffect, useRef, useState, ReactNode } from "react"

interface ReactPopoverProps {
  children: ReactNode,
  content: ReactNode,
  trigger?: "click" | "hover",
}

function Popover({
  children,
  content,
  trigger = "hover",
}: ReactPopoverProps) {
  const [show, setShow] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const handleMouseOver = () => {
    if (trigger === "hover") {
      setShow(true)
    }
  }

  const handleMouseLeft = () => {
    if (trigger === "hover") {
      setShow(false)
    }
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShow(false)
      }
    }

    if (show) {
      // Bind the event listener
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        // Unbind the event listener on clean up
        document.removeEventListener("mousedown", handleClickOutside);
      }
    }
  }, [show, wrapperRef])

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={handleMouseOver}
      onMouseLeave={handleMouseLeft}
      className="w-fit h-fit relative flex justify-center"
    >
      <div onClick={() => setShow(!show)}>{children}</div>
      <div
        hidden={!show}
        className="min-w-fit h-fit absolute top-[100%] left-[0%] z-50 transition-all duration-750"
      >
          {content}
      </div>
    </div>
  )
}

export default Popover