import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaWhatsapp } from "react-icons/fa";

const ContactUs = () => {
  const [formData, setFormData] = useState({
      name: "",
      phone: "",
      service: "",
      message:""
    });
  
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
  
    const sendToWhatsApp = () => {
      const adminNumber = "919174273948"; // Admin ka WhatsApp number (country code ke sath)
      const message = `📅 New Service Query
  Name: ${formData.name}
  Phone: ${formData.phone}
  Service: ${formData.service}
  message: ${formData.message}`;
  
      const url = `https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank"); // WhatsApp open karega
    };
  
  return (
    <div
      className="relative flex size-full min-h-screen flex-col bg-[#f8fcfa] group/design-root overflow-x-hidden"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
      <Navbar/>
        {/* Content */}
        <div className="px-40 flex mt-10 flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            {/* Contact Heading */}
            <div className="flex flex-wrap justify-between gap-3 p-4">
              <div className="flex min-w-72 flex-col gap-3">
                <p className="text-[#0c1c17] tracking-light text-[32px] font-bold leading-tight">
                  Contact Us
                </p>
                <p className="text-[#46a080] text-sm font-normal leading-normal">
                  We're here to help! Reach out to us with any questions or inquiries. Our team is
                  dedicated to providing prompt and helpful assistance.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <input
                  placeholder="Your Name"
                  name="name"
                value={formData.name}
                onChange={handleChange}
                  className="form-input flex w-full rounded-lg text-[#0c1c17] border border-[#cde9df] bg-[#f8fcfa] h-14 placeholder:text-[#46a080] p-[15px] text-base font-normal focus:outline-0 focus:ring-0 focus:border-[#cde9df]"
                />
              </label>
            </div>
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <input
                  placeholder="Your Phone"
                  name="phone"
                value={formData.phone}
                onChange={handleChange}
                  className="form-input flex w-full rounded-lg text-[#0c1c17] border border-[#cde9df] bg-[#f8fcfa] h-14 placeholder:text-[#46a080] p-[15px] text-base font-normal focus:outline-0 focus:ring-0 focus:border-[#cde9df]"
                />
              </label>
            </div>
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <input
                  placeholder="Service"
                  name="service"
                value={formData.service}
                onChange={handleChange}
                  className="form-input flex w-full rounded-lg text-[#0c1c17] border border-[#cde9df] bg-[#f8fcfa] h-14 placeholder:text-[#46a080] p-[15px] text-base font-normal focus:outline-0 focus:ring-0 focus:border-[#cde9df]"
                />
              </label>
            </div>
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                  placeholder="Your Message"
                  className="form-input flex w-full rounded-lg text-[#0c1c17] border border-[#cde9df] bg-[#f8fcfa] min-h-36 placeholder:text-[#46a080] p-[15px] text-base font-normal focus:outline-0 focus:ring-0 focus:border-[#cde9df]"
                ></textarea>
              </label>
            </div>
            <div className="flex px-4 py-3 gap-4 justify-start">
              <button  onClick={sendToWhatsApp} className="flex shadow-md hover:bg-white hover:text-black min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#019863] text-[#f8fcfa] text-sm font-bold tracking-[0.015em]">
                <span className="truncate">Send Message</span>
              </button>
              <a href="https://www.whatsapp.com/channel/0029VauEr2Q5PO13RcfT6G27">
                <button className="flex gap-2 hover:bg-white shadow-md hover:text-black items-center min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#019863] text-[#f8fcfa] text-sm font-bold tracking-[0.015em]">
                <FaWhatsapp className="text-2xl" />
                <span className="truncate">Join  Our WhatsApp Group</span>
              </button>
              </a>
            </div>

            {/* Location Info */}
            <h2 className="text-[#0c1c17] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
              Our Location
            </h2>
            <p className="text-[#0c1c17] text-base font-normal leading-normal pb-3 pt-1 px-4">
              Visit us at our physical location for in-person assistance. We are ready
              to assist you with all your needs.
            </p>
            <div className="p-4 grid grid-cols-[20%_1fr] gap-x-6">
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cde9df] py-5">
                <p className="text-[#46a080] text-sm font-normal">Address</p>
                <p className="text-[#0c1c17] text-sm font-normal">Shop No 54 C Friends Colony Ashoka Garden Bhopal</p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cde9df] py-5">
                <p className="text-[#46a080] text-sm font-normal">Phone</p>
                <p className="text-[#0c1c17] text-sm font-normal">+91-9174273948</p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#cde9df] py-5">
                <p className="text-[#46a080] text-sm font-normal">Email</p>
                <p className="text-[#0c1c17] text-sm font-normal">srinfo00@gmail.com</p>
              </div>
            </div>

            {/* Map */}
           <div className="w-full h-96">
      
      <iframe
      
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3665.4768109109104!2d77.4320389!3d23.262118299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c69002bcdd1fb%3A0x1209892bff4446e8!2sAnant%20Online%20Solution!5e0!3m2!1sen!2sin!4v1756905111461!5m2!1sen!2sin" 
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
     ></iframe>
    </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default ContactUs;
