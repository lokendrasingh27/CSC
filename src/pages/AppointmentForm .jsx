import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    service: "",
    time:"",
    email:"",
    additional:""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendToWhatsApp = () => {
    const adminNumber = "919174273948"; // Admin ka WhatsApp number (country code ke sath)
    const message = `📅 New Appointment Request
Name: ${formData.name}
Phone: ${formData.phone}
Date: ${formData.date}
Service: ${formData.service}
email: ${formData.email}
time: ${formData.time}
additionalInfo: ${formData.additional}`;

    const url = `https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank"); // WhatsApp open karega
  };

  return (
      <div className="relative flex min-h-screen flex-col bg-white font-sans">
      {/* Header */}
     <Navbar/>

      {/* Appointment Form */}
      <main className="flex flex-1 justify-center lg:mt-14 px-6 py-5">
        <div className="max-w-[960px] w-full">
          <h1 className="text-[32px] font-bold text-[#111618] mb-6">
            Book an Appointment
          </h1>

          <form className="space-y-4 max-full">
            {/* Service */}
            <div className="lg:flex lg:gap-4">
              <label className="block">
              <span className="text-base font-medium">Service</span>
              <input
                type="text"
                placeholder="Select Service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full h-14 mt-2 rounded-lg bg-[#f0f3f4] p-4 placeholder-[#617c89] focus:outline-none"
              />
            </label>

            {/* Date */}
            <label className="block">
              <span className="text-base font-medium">Date</span>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full h-14 mt-2 rounded-lg bg-[#f0f3f4] p-4 text-[#111618] focus:outline-none"
              />
            </label>
            {/* Time */}
            <label className="block">
              <span className="text-base font-medium">Time</span>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full h-14 mt-2 rounded-lg bg-[#f0f3f4] p-4 text-[#111618] focus:outline-none"
              />
            </label>
            </div>


          <div className="lg:flex lg:gap-4">
              {/* Name */}
            <label className="block">
              <span className="text-base font-medium">Full Name</span>
              <input
                type="text"
                placeholder="Your Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full h-14 mt-2 rounded-lg bg-[#f0f3f4] p-4 placeholder-[#617c89] focus:outline-none"
              />
            </label>

            {/* Email */}
            <label className="block">
              <span className="text-base font-medium">Email</span>
              <input
                type="email"
                placeholder="Your Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full h-14 mt-2 rounded-lg bg-[#f0f3f4] p-4 placeholder-[#617c89] focus:outline-none"
              />
            </label>

            {/* Phone */}
            <label className="block">
              <span className="text-base font-medium">Phone</span>
              <input
                type="tel"
                placeholder="Your Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full h-14 mt-2 rounded-lg bg-[#f0f3f4] p-4 placeholder-[#617c89] focus:outline-none"
              />
            </label>
          </div>

            {/* Notes */}
            <label className="block">
              <span className="text-base font-medium">Additional Notes</span>
              <textarea
              name="additional"
                value={formData.additional}
              onChange={handleChange}
                placeholder="Any additional information"
                className="w-full min-h-[120px] mt-2 rounded-lg bg-[#f0f3f4] p-4 placeholder-[#617c89] focus:outline-none"
              ></textarea>
            </label>

            {/* Submit */}
            <div className="flex justify-end">
              <button
                type="submit"
                onClick={sendToWhatsApp}
                className="h-10 px-4 bg-[#13a4ec] text-white text-sm font-bold rounded-lg"
              >
                Book Appointment
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
    <Footer/>
    </div>
  );
};

export default AppointmentForm;
