import React, { useState } from 'react'
import assets from '../assets/assets'
import ThemeToggleBtn from './ThemeToggleBtn'
import { motion } from "motion/react"

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <motion.div 
      initial={{opacity:0,y:-50}}
      animate={{opacity:1, y:0}}
      transition={{duration:0.6,ease:"easeOut"}}
      className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70 py-4"
    >

      {/* Logo */}
      {/* <img
        className="w-32 sm:w-40"
        src={theme === "dark" ? assets.logo_dark : assets.logo}
        alt="Institute of Digital Risk"
      /> */}
      {/* Logo */}
<img
  className="w-12 sm:w-14"
  src={assets.new_logo}
  alt="Institute of Digital Risk"
/>

      {/* Navigation */}
      <div
        className={`flex sm:items-center gap-5 text-gray-700 dark:text-white sm:text-sm 
        max-sm:fixed max-sm:top-16 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full 
        max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-8 transition-all duration-300
        ${sidebarOpen ? "max-sm:w-60 max-sm:pl-10" : "max-sm:w-0 max-sm:overflow-hidden"}`}
      >

        {/* Close icon */}
        <img
          onClick={() => setSidebarOpen(false)}
          src={assets.close_icon}
          className="w-5 top-4 absolute sm:hidden right-4 cursor-pointer"
          alt="close"
        />

        <a onClick={()=>setSidebarOpen(false)} href="#hero" className="sm:hover:border-b">Home</a>

        <a onClick={()=>setSidebarOpen(false)} href="#about" className="sm:hover:border-b">
          About IDR
        </a>

        <a onClick={()=>setSidebarOpen(false)} href="#services" className="sm:hover:border-b">
          Our Model
        </a>

        <a onClick={()=>setSidebarOpen(false)} href="#community" className="sm:hover:border-b">
          Community
        </a>

        <a onClick={()=>setSidebarOpen(false)} href="#contact-us" className="sm:hover:border-b">
          Contact
        </a>

      </div>

      {/* Right side buttons */}
      <div className="flex items-center gap-4">
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />

        <a
          href="#contact-us"
          className="max-sm:hidden flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full cursor-pointer hover:scale-105 transition-all text-sm"
        >
          Register Interest
          <img src={assets.arrow_icon} width={14} alt="Arrow" />
        </a>
      </div>

      {/* Hamburger */}
      <img
        onClick={() => setSidebarOpen(true)}
        src={assets.menu_icon}
        className={`w-6 sm:hidden cursor-pointer ${sidebarOpen ? 'hidden' : ''}`}
        alt="menu"
      />

    </motion.div>
  )
}

export default Navbar