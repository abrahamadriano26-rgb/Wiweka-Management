
"use client";

import type { NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Navbar: NextPage = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Service", href: "/service" },
  ];

  const mobileMenuItems = [
    ...menuItems,
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white shadow-[0px_4px_4px_rgba(0,_0,_0,_0.15)] font-inter">

      {/* NAVBAR UTAMA */}

      <div className="w-full min-h-[4.25rem] sm:min-h-[4.5rem] md:min-h-[5.375rem] lg:min-h-[5.375rem] relative flex items-center justify-between py-px px-4 sm:px-6 md:px-12 lg:px-20 box-border gap-5">

        {/* LOGO */}

        <div className="min-h-[4.25rem] sm:min-h-[4.5rem] md:min-h-[5.375rem] lg:min-h-[5.375rem] w-[9.8125rem] relative overflow-hidden shrink-0 flex items-center">

          <Image
            src="/Logo.avif"
            alt="Wiweka Management"
            width={120}
            height={73}
            priority
            className="w-[6.5rem] sm:w-[7rem] md:w-[7.5rem] lg:w-[7.5rem] h-auto object-contain"
          />

        </div>


        {/* MENU DESKTOP */}

        <div className="hidden lg:flex items-center justify-center gap-5">

          {menuItems.map((item) => {

            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  rounded-[0.625rem]
                  flex
                  items-center
                  justify-center
                  p-2.5
                  transition-all
                  duration-200

                  ${
                    isActive
                      ? "bg-slateblue text-white"
                      : "text-black/70 hover:text-black hover:font-bold"
                  }
                `}
              >

                <div className="relative text-base whitespace-nowrap">
                  {item.name}
                </div>

              </Link>
            );

          })}

        </div>


        {/* CONTACT BUTTON */}

        <Link
          href="/contact"
          className={`
            hidden
            lg:flex
            h-[2.5625rem]
            w-[5.75rem]
            rounded-[0.3125rem]
            bg-slateblue
            shrink-0
            items-center
            justify-center
            p-2.5
            gap-[0.3125rem]
            text-white
            transition-all
            duration-200
            hover:bg-[#243bb0]
          `}
        >

          <span className="relative text-base">
            Contact
          </span>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
          >
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>

        </Link>


        {/* HAMBURGER MENU */}

        <div className="flex items-center justify-end shrink-0 lg:hidden">

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="w-12 h-12 sm:w-[3.25rem] sm:h-[3.25rem] md:w-[3.5rem] md:h-[3.5rem] rounded-[0.625rem] flex flex-col items-center justify-center gap-1.5 hover:bg-black/5 transition duration-200"
          >

            {/* GARIS 1 */}

            <span
              className={`
                block
                w-6 sm:w-[1.625rem] md:w-7
                h-0.5
                bg-black
                transition-all
                duration-300

                ${isOpen ? "translate-y-2 rotate-45" : ""}
              `}
            />


            {/* GARIS 2 */}

            <span
              className={`
                block
                w-6 sm:w-[1.625rem] md:w-7
                h-0.5
                bg-black
                transition-all
                duration-300

                ${isOpen ? "opacity-0" : "opacity-100"}
              `}
            />


            {/* GARIS 3 */}

            <span
              className={`
                block
                w-6 sm:w-[1.625rem] md:w-7
                h-0.5
                bg-black
                transition-all
                duration-300

                ${isOpen ? "-translate-y-2 -rotate-45" : ""}
              `}
            />

          </button>

        </div>

      </div>


      {/* MENU MOBILE + TABLET */}

      <div
        className={`
          lg:hidden
          w-full
          overflow-hidden
          border-t
          border-black/5
          bg-white
          transition-all
          duration-300
          ease-in-out

          ${
            isOpen
              ? "max-h-[30rem] opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >

        <div className="w-full flex flex-col px-4 sm:px-6 md:px-12 py-3 bg-white">

          {mobileMenuItems.map((item) => {

            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`
                  w-full
                  rounded-[0.625rem]
                  flex
                  items-center
                  p-3
                  md:p-3.5
                  transition-all
                  duration-200

                  ${
                    isActive
                      ? "bg-slateblue text-white"
                      : "text-black/70 hover:bg-black/5 hover:text-black"
                  }
                `}
              >

                <div className="relative text-sm sm:text-[0.9375rem] md:text-base">
                  {item.name}
                </div>

              </Link>
            );

          })}

        </div>

      </div>

    </nav>
  );
};

export default Navbar;
