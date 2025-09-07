import React from 'react'
import { Link } from 'react-router-dom'
import { FaWhatsapp } from "react-icons/fa";


const Hero = () => {
  return (
    <>
    <div className="@[480px]:p-4 ">
                <div
                  className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-lg items-start justify-end px-4 pb-10 @[480px]:px-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuCRnO2IzcFB-K_lnH8JZRAD5ptj4pBcXRl4_q8uRHw2rsvwKINjN-BNEy-DF5ySsoXS9-s6XTlyYZ-oxQP8fDAQeIHM22Qm03MuO8c0ze42g6Pk65SeRHhS-n0DhvQPvqsUP8WHLActEfvv0brdD4GpCrHW1nxiaXiDgynfdLfv4vOwrGfVNd1MxolMBiEIP23GNBo4vbDeUiQB32p-vJNwX33RXW1az44oBIyYVd3l6P-C6kpcMKh1h3RDzDkfw1AbzuaLee_uF2E')",
                  }}
                >
                  <div className="flex flex-col gap-2 text-left">
                    <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">
                      Anant Online
                    </h1>
                    <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl">
                      Empowering Communities Through Digital Access
                    </h1>
                    <h2 className="text-white text-sm @[480px]:text-base font-normal leading-normal">
                      Your local hub for essential digital services, bridging the gap and fostering growth.
                    </h2>
                  </div>
                  <Link to='/services'>
                  <button className="flex min-w-[84px] shadow-md max-w-[480px] hover:bg-white hover:text-black cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-[#019863] text-[#f8fcfa] text-sm font-bold">
                    <span  className="truncate">Explore Services</span>
                  </button>
                  </Link>
                   <a href="https://www.whatsapp.com/channel/0029VauEr2Q5PO13RcfT6G27">
                  <div className=' '>
                     <h1 className='text-white text-xl font-bold'>"Stay Updated, Stay Ahead – Join our WhatsApp Group today!"</h1>
                                  <button className="flex shadow-md hover:bg-white hover:text-black gap-2 mt-2 items-center min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#019863] text-[#f8fcfa] text-sm font-bold tracking-[0.015em]">
                                  <FaWhatsapp className="text-2xl" />
                                  <span className="truncate group-hover:">Join  Our WhatsApp Group</span>
                                </button>
                  </div>
                                </a>
                </div>
              </div>
    </>
  )
}

export default Hero
