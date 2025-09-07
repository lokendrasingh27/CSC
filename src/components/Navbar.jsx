import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MdOutlineCellTower } from "react-icons/md";
import { IoMdMenu } from "react-icons/io";
import { IoMdClose } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";

const Navbar = () => {
   const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [open, setOpen] = useState(false);
  return (
    <>
    <header 
     
    className={ `w-full fixed z-9 
      transition-colors duration-300  ${
        scrolled ? "bg-green-100 shadow-md" : "bg-transparent"
      } flex items-center justify-between overflow-hidden whitespace-nowrap  lg:px-10 px-2 py-3`}
    >
          <div className="flex items-center   gap-4 text-[#0c1c17]">
            <div className="items-center gap-2 flex ">
              <MdOutlineCellTower  className='text-4xl' />
            <h2 className="text-[#0c1c17] hidden lg:block pt-2 text-lg font-bold leading-tight tracking-[-0.015em]">
             Anant Online
            </h2>
            </div>
          </div>
          <div>

              {/* Menu Icon */}
        <button  onClick={() => setOpen(true)}>
            <IoMdMenu className='lg:hidden   text-black text-xl' />
          {/* <menu size={28} /> */}
        </button>
      </div>

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 z-50`}
      >
        {/* Close Icon */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-semibold">Menu</h2>
          <button onClick={() => setOpen(false)}>
            <IoMdClose />
          </button>
        </div>

        {/* Menu Links */}
        <div className="flex flex-col p-4 space-y-4">
           <Link to='/'>
              <button className="text-[#0c1c17] text-sm font-medium leading-normal">Home</button>
              </Link>
             <Link to='/services'>
              <button className="text-[#0c1c17] text-sm font-medium leading-normal">Services</button>
              
             </Link>
              <Link to='/about'>
              <button className="text-[#0c1c17] text-sm font-medium leading-normal">About Us</button>
              
              </Link>
              <Link to='/contact'>
              <button className="text-[#0c1c17] text-sm font-medium leading-normal">Contact</button>
              
              </Link>
               <a href="https://www.whatsapp.com/channel/0029VauEr2Q5PO13RcfT6G27">
                              <button className="flex gap-2 items-center min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#019863] text-[#f8fcfa] text-sm font-bold tracking-[0.015em]">
                              <FaWhatsapp className="text-2xl" />
                              <span className="truncate">Join </span>
                            </button>
                            </a>
        </div>
      </div>
         
            
          <div className="lg:flex  hidden lg:block flex-1 justify-end gap-8">
            <div className="flex  items-center gap-9">
              <Link to='/'>
              <button className="text-[#0c1c17] text-sm font-medium leading-normal">Home</button>
              </Link>
             <Link to='/services'>
              <button className="text-[#0c1c17] text-sm font-medium leading-normal">Services</button>
              
             </Link>
              <Link to='/about'>
              <button className="text-[#0c1c17] text-sm font-medium leading-normal">About Us</button>
              
              </Link>
              <Link to='/contact'>
              <button className="text-[#0c1c17] text-sm font-medium leading-normal">Contact</button>
              
              </Link>
               <a href="https://www.whatsapp.com/channel/0029VauEr2Q5PO13RcfT6G27">
                              <button className="flex gap-2 items-center min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#019863] text-[#f8fcfa] text-sm font-bold tracking-[0.015em]">
                              <FaWhatsapp className="text-2xl" />
                              <span className="truncate">Join </span>
                            </button>
                            </a>
            </div>
           {/* <Link to='/login'>
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#019863] text-[#f8fcfa] text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Login</span>
            </button>
            </Link>
            <Link to='/signup'>
            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#019863] text-[#f8fcfa] text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Signup</span>
            </button>
            </Link> */}
            
          </div>
            
        </header>
    </>
  )
}

export default Navbar
