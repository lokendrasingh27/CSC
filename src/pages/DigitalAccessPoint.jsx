import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import servicesData from "../servicesData.json";
import AllservicesData from "../allservices.json";
import { Link } from "react-router-dom";
;
const DigitalAccessPoint = () => {
const [open , setOpen ] = useState(false)
  const [selectedService, setSelectedService] = useState(null);
  const [open2 , setOpen2 ] = useState(false)
  const [selectedService2, setSelectedService2] = useState(null);

  // dialog open karne ka function
  const handleOpen = (service) => {
    setSelectedService(service);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setSelectedService(null);
  };
  const handleOpen2 = (service) => {
    setSelectedService2(service);
    setOpen2(true);
  };
  const handleClose2 = () => {
    setOpen2(false);
    setSelectedService2(null);
  };
  // dialog close karne ka function

  return (
      <>
      <div
      className="relative overflow-hidden flex   flex-col bg-[#f8fcfa] group/design-root overflow-hidden"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
      >
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
          <Navbar/> 

        {/* Hero Section */}
        <div className="lg:px-40 mt-10 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            <div className="@container">
             <Hero/>
            </div>

            {/* Services Section */}
            <h2 className="text-[#0c1c17] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
              Our Services
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
            {
              servicesData.services.map((service,idx)=>{

                return<div key={idx}   onClick={() => handleOpen2(service)} className="flex flex-col gap-3 pb-3">
                  {/* <div
                    className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg"
                    style={{ backgroundImage: `url(${service.image})` }}
                  /> */}
                  <img className="rounded-xl" src={service.image} alt="" />
                  <div>
                    <p className="text-[#0c1c17] text-base font-medium leading-normal">{service.serviceName}</p>
                    <p className="text-[#46a080] text-sm font-normal leading-normal">{service.description}</p>
                  </div>
                </div>
              })
            }
                          {/* Modal (Dialog) 2 */}
      {open2 && selectedService2 && (
        <div className="fixed inset-0 flex mb-20  items-center justify-center bg-black/50 z-99">
          <div className="bg-white w-full h-full lg:w-[80vw] lg:h-[80vh] pb-14 overflow-y-auto mt-20  rounded-xl shadow-lg p-6 relative">
           <div>
              <img src={selectedService2.image} alt="" />
            </div>
            <h3 className="text-xl mt-4 font-semibold mb-2">
              {selectedService2.serviceName}
            </h3>
            <p className="text-gray-600 mb-4">{selectedService2.description}</p>

            <h4 className="font-medium mb-2">Required Documents:</h4>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {selectedService2.documents.map((doc, i) => (
                <li key={i}>{doc}</li>
              ))}
            </ul>

            {/* Close button */}
            <div className="w-full flex gap-2 lg:gap-6 items-center">

            <button
              className="mt-4 px-4 py-1 bg-black text-white rounded-lg  transition"
              onClick={handleClose2}
            >
              Close
            </button>
             <Link to="/appointment">
                  <button
                    className="flex mt-4 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 flex-row-reverse 
                    hover:bg-[#f0f3f4] bg-[#019863] text-white hover:text-[#111618] text-sm font-medium leading-normal w-fit"
                  >
                    <span className="truncate">Book Appointment</span>
                  </button>
                  </Link>
            </div>
          </div>
        </div>
      )}
           
            </div>

            {/* Quick Links */}
            <h2 className="text-[#0c1c17] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
              Quick Links
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
             {
              AllservicesData.services.map((service,i)=>{

                return  <div
                    key={i}
                      onClick={() => handleOpen(service)}
                    className="flex flex-1 gap-3 rounded-lg border hover:bg-[#019863] hover:text-white border-[#cde9df] bg-[#f8fcfa] p-4 items-center"
                  >
                    <div className="text-[#0c1c17]" >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24px"
                        height="24px"
                        fill="currentColor"
                        viewBox="0 0 256 256"
                      >
                        <path d="M200,112a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h40A8,8,0,0,1,200,112Z..." />
                      </svg>
                    </div>
                    <h2 className=" text-base font-bold leading-tight">{service.serviceName}</h2>
                  </div>
              })
             }
                  {/* Modal (Dialog) */}
      {open && selectedService && (
        <div className="fixed inset-0 flex  items-center justify-center bg-black/50 z-50">
          <div className="bg-white w-[80vw]  overflow-y-auto rounded-xl shadow-lg p-6 relative">
            <div>
              <img src={selectedService.image} alt="" />
            </div>
            <h3 className="text-xl mt-4 font-semibold mb-2">
              {selectedService.serviceName}
            </h3>
            <p className="text-gray-600 mb-4">{selectedService.description}</p>

            <h4 className="font-medium mb-2">Required Documents:</h4>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              {selectedService.documents.map((doc, i) => (
                <li key={i}>{doc}</li>
              ))}
            </ul>

            {/* Close button */}
           <div className="w-full flex gap-2 lg:gap-6 items-center">

            <button
              className="mt-4 px-4 py-1 bg-black text-white rounded-lg  transition"
              onClick={handleClose  }
            >
              Close
            </button>
             <Link to="/appointment">
                  <button
                    className="flex mt-4 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 flex-row-reverse 
                    hover:bg-[#f0f3f4] bg-[#019863] text-white hover:text-[#111618] text-sm font-medium leading-normal w-fit"
                  >
                    <span className="truncate">Book Appointment</span>
                  </button>
                  </Link>
            </div>
          </div>
        </div>
      )}
           
            </div>
          </div>
        </div>

        {/* Footer */}
        <Footer/>
      </div>
    </div>
      </>
  );
};

export default DigitalAccessPoint;
