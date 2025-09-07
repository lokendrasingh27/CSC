import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import servicesData from "../servicesData.json";
import AllservicesData from "../allservices.json";
import { Link } from "react-router-dom";

const Services = () => {



  return (
    <div
      className="relative flex size-full min-h-screen flex-col bg-white group/design-root overflow-x-hidden"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
        <Navbar/>

        {/* Content */}
        <div className="px-40 mt-10 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            {/* Section Title */}
            <div className="flex-wrap justify-between gap-3 p-4">
              <div className="flex min-w-72 flex-col gap-3">
                <p className="text-[#101816] tracking-light text-[32px] font-bold mb-4 leading-tight">Our Services</p>
                  </div>

                  {
                   servicesData.services.map((service,idx)=>{
                    return <div key={idx} className=" lg:p-4 py-2">
              <div className="lg:flex  p-2 lg:p-4 shadow-md   lg:items-stretch lg:justify-between lg:gap-4 rounded-lg">
                <div
                  className="w-full lg:hidden h-full rounded-xl  bg-cover rounded-lg flex-1">
                    <img className="rounded-xl" src={service.image} alt="" />
                  </div>
                <div className="flex flex-[2_2_0px] flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <p className="name text-[#111618] text-base font-bold leading-tight">{service.serviceName}</p>
                    <label htmlFor="">Services </label>
                    <p className="description text-[#617c89] text-sm font-normal leading-normal">{service.description}</p>
                    <label htmlFor="">Required Documents </label>
                    <p className="documents text-[#617c89] text-sm font-normal leading-normal">{service.documents}</p>
                  </div>
                  <Link to="/appointment">
                  <button
                    className="flex  min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 flex-row-reverse 
                    hover:bg-[#f0f3f4] bg-[#019863] text-white hover:text-[#111618] text-sm font-medium leading-normal w-fit"
                  >
                    <span className="truncate">Book Appiontment</span>
                  </button>
                  </Link>
                </div>
                <div
                  className="w-full hidden lg:block h-full rounded-xl  bg-cover rounded-lg flex-1">
                    <img className="rounded-xl" src={service.image} alt="" />
                  </div>
              </div>
                           </div>
              
                   }) 
                  }

                  {
                   AllservicesData.services.map((service,idx)=>{
                       return <div key={idx} className="lg:p-4 py-2">
              <div className="lg:flex shadow-md p-2 lg:p-4  lg:items-stretch lg:justify-between lg:gap-4 rounded-lg">
                <div
                  className="w-full lg:hidden mb-4 h-full rounded-xl  bg-cover rounded-lg flex-1">
                    <img className="rounded-xl" src={service.image} alt="" />
                  </div>
                <div className="flex flex-[2_2_0px] flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <p className="name text-[#111618] text-base font-bold leading-tight">{service.serviceName}</p>
                    <label htmlFor="">Services </label>
                    <p className="description text-[#617c89] text-sm font-normal leading-normal">{service.description}</p>
                    <label htmlFor="">Required Documents </label>
                    <p className="documents text-[#617c89] text-sm font-normal leading-normal">{service.documents}</p>
                  </div>
                 <Link to="/appointment">
                  <button
                    className="flex  min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 flex-row-reverse 
                    hover:bg-[#f0f3f4] bg-[#019863] text-white hover:text-[#111618] text-sm font-medium leading-normal w-fit"
                  >
                    <span className="truncate">Book Appiontment</span>
                  </button>
                  </Link>
                </div>
                <div
                  className="w-full hidden lg:block h-full rounded-xl  bg-cover rounded-lg flex-1">
                    <img className="rounded-xl" src={service.image} alt="" />
                  </div>
              </div>
               </div>
                   }) 
                  }
                 </div>

            {/* Digital Services */}
            
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Services;
