import React from "react";
import { Link } from "react-router-dom";

const SignUp = () => {
  return (
    <div
      className="relative flex items-center justify-center size-full min-h-screen flex-col bg-white group/design-root overflow-x-hidden"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
    >
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f5f3] px-10 py-3">
          <div className="flex items-center gap-4 text-[#101816]">
            <div className="size-4">
              <svg
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_6_535)">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z"
                    fill="currentColor"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_6_535">
                    <rect width="48" height="48" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <h2 className="text-[#101816] text-lg font-bold leading-tight tracking-[-0.015em]">
              CSC Shop
            </h2>
          </div>
        </header>

        {/* Form Section */}
        <div className="px-40 flex flex-1 justify-center py-5 ">
          <div className="layout-content-container flex flex-col w-[512px] max-w-[512px] py-5 max-w-[960px] flex-1">
            <h2 className="text-[#101816] tracking-light text-[28px] font-bold leading-tight px-4 text-center pb-3 pt-5">
              Create an account
            </h2>

            {/* Full Name */}
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#101816] text-base font-medium leading-normal pb-2">
                  Full Name
                </p>
                <input
                  placeholder="Enter your full name"
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#101816] 
                  focus:outline-0 focus:ring-0 border border-[#dae7e2] bg-white focus:border-[#dae7e2] h-14 
                  placeholder:text-[#5e8d7c] p-[15px] text-base font-normal leading-normal"
                />
              </label>
            </div>

            {/* Email */}
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#101816] text-base font-medium leading-normal pb-2">
                  Email
                </p>
                <input
                  placeholder="Enter your email"
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#101816] 
                  focus:outline-0 focus:ring-0 border border-[#dae7e2] bg-white focus:border-[#dae7e2] h-14 
                  placeholder:text-[#5e8d7c] p-[15px] text-base font-normal leading-normal"
                />
              </label>
            </div>

            {/* Password */}
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#101816] text-base font-medium leading-normal pb-2">
                  Password
                </p>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#101816] 
                  focus:outline-0 focus:ring-0 border border-[#dae7e2] bg-white focus:border-[#dae7e2] h-14 
                  placeholder:text-[#5e8d7c] p-[15px] text-base font-normal leading-normal"
                />
              </label>
            </div>

            {/* Confirm Password */}
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#101816] text-base font-medium leading-normal pb-2">
                  Confirm Password
                </p>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#101816] 
                  focus:outline-0 focus:ring-0 border border-[#dae7e2] bg-white focus:border-[#dae7e2] h-14 
                  placeholder:text-[#5e8d7c] p-[15px] text-base font-normal leading-normal"
                />
              </label>
            </div>

            {/* Button */}
            <div className="flex px-4 py-3">
              <button
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden 
                rounded-lg h-10 px-4 flex-1 bg-[#019863] text-white text-sm font-bold leading-normal tracking-[0.015em]"
              >
                <span className="truncate">Register</span>
              </button>
            </div>

            {/* Already have an account */}
            <p className="text-[#5e8d7c] text-sm font-normal leading-normal pb-3 pt-1 px-4 text-center underline">
              Already have an account? 
              <Link to='/login'>
              Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
