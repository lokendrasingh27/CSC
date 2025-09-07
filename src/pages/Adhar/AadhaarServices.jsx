import React from "react";
import Navbar from "../../components/Navbar";

const AadhaarServices = () => {
  return (
    <div
      className="relative flex size-full min-h-screen flex-col bg-white group/design-root overflow-x-hidden"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
    >
      {/* Header */}
      <div className="layout-container flex h-full grow flex-col">
        <Navbar/>

        {/* Body */}
        <div className="px-6 md:px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            {/* Breadcrumb */}
            <div className="flex flex-wrap gap-2 p-4">
              <a className="text-[#5e8d7c] text-base font-medium" href="#">
                Services
              </a>
              <span className="text-[#5e8d7c]">/</span>
              <span className="text-[#101816] font-medium">
                Aadhaar Services
              </span>
            </div>

            {/* Hero */}
            <div className="flex flex-wrap justify-between gap-3 p-4">
              <div className="flex min-w-72 flex-col gap-3">
                <p className="text-[#101816] text-[32px] font-bold leading-tight">
                  Aadhaar Services
                </p>
                <p className="text-[#5e8d7c] text-sm">
                  Comprehensive Aadhaar services to meet your needs.
                </p>
              </div>
            </div>

            {/* Services Offered */}
            <h2 className="text-[#101816] text-[22px] font-bold px-4 pb-3 pt-5">
              Services Offered
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
              {[
                "Aadhaar Enrollment",
                "Aadhaar Update",
                "Aadhaar Download",
                "Aadhaar Reprint",
                "Mobile Number Update",
                "Address Update",
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 rounded-lg border border-[#dae7e2] bg-white p-4"
                >
                  <div className="text-[#101816]">
                    {/* Replace this with Icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="currentColor"
                      viewBox="0 0 256 256"
                    >
                      <path d="M200,112a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h40A8,8,0,0,1,200,112Zm-8,24H152a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm40-80V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Z"></path>
                    </svg>
                  </div>
                  <h2 className="text-[#101816] text-base font-bold">{service}</h2>
                </div>
              ))}
            </div>

            {/* Required Documents */}
            <h2 className="text-[#101816] text-[22px] font-bold px-4 pb-3 pt-5">
              Required Documents
            </h2>
            <div className="p-4 grid grid-cols-[20%_1fr] gap-x-6">
              <div className="col-span-2 grid grid-cols-subgrid border-t border-[#dae7e2] py-5">
                <p className="text-[#5e8d7c] text-sm">Proof of Identity</p>
                <p className="text-[#101816] text-sm">
                  Passport, PAN Card, Voter ID
                </p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-[#dae7e2] py-5">
                <p className="text-[#5e8d7c] text-sm">Proof of Address</p>
                <p className="text-[#101816] text-sm">
                  Ration Card, Bank Statement, Utility Bill
                </p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-[#dae7e2] py-5">
                <p className="text-[#5e8d7c] text-sm">
                  Date of Birth Certificate
                </p>
                <p className="text-[#101816] text-sm">
                  Birth Certificate, School Leaving Certificate
                </p>
              </div>
            </div>

            {/* Pricing */}
            <h2 className="text-[#101816] text-[22px] font-bold px-4 pb-3 pt-5">
              Pricing
            </h2>
            <div className="p-4 grid grid-cols-[20%_1fr] gap-x-6">
              <div className="col-span-2 grid grid-cols-subgrid border-t border-[#dae7e2] py-5">
                <p className="text-[#5e8d7c] text-sm">Aadhaar Enrollment</p>
                <p className="text-[#101816] text-sm">Free</p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-[#dae7e2] py-5">
                <p className="text-[#5e8d7c] text-sm">Aadhaar Update</p>
                <p className="text-[#101816] text-sm">Rs. 50</p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-[#dae7e2] py-5">
                <p className="text-[#5e8d7c] text-sm">Aadhaar Reprint</p>
                <p className="text-[#101816] text-sm">Rs. 50</p>
              </div>
            </div>

            {/* CTA */}
            <div className="flex px-4 py-3 justify-end">
              <button className="flex min-w-[84px] h-10 px-4 rounded-lg bg-[#019863] text-white text-sm font-bold">
                <span className="truncate">Book Appointment</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AadhaarServices;
