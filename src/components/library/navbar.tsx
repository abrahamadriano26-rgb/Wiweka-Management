
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Service", href: "/service" },
  ];

  return (
    <nav className="fixed left-0 top-0 z-50 w-full bg-white font-inter shadow-[0_4px_4px_rgba(0,0,0,0.15)]">

      {/* NAVBAR UTAMA */}
      <div
        className="
          relative
          mx-auto
          flex
          min-h-[5.25rem]
          w-full
          max-w-[90rem]
          items-center
          justify-between
          gap-3
          px-4
          py-1
          sm:min-h-[5.5rem]
          sm:px-6
          md:min-h-[5.5rem]
          md:px-12
          lg:min-h-[5.375rem]
          lg:gap-5
          lg:px-20
          lg:py-px
        "
      >
        {/* LOGO */}
        <div
          className="
            relative
            flex
            min-h-[5rem]
            w-[9.8125rem]
            shrink-0
            items-center
            overflow-hidden
            sm:min-h-[5.25rem]
            md:min-h-[5.375rem]
          "
        >
          <Image
            src="/Logo.avif"
            alt="Wiweka Management"
            width={120}
            height={73}
            priority
            className="
              h-auto
              w-[8rem]
              object-contain
              sm:w-[8.25rem]
              md:w-[8.5rem]
              lg:w-[7.5rem]
            "
          />
        </div>

        {/* MENU DESKTOP */}
        <div className="hidden items-center justify-center gap-5 lg:flex">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex
                  items-center
                  justify-center
                  rounded-[0.625rem]
                  p-2.5
                  transition-all
                  duration-200
                  ${
                    isActive
                      ? "bg-slateblue text-white"
                      : "text-black/70 hover:font-bold hover:text-black"
                  }
                `}
              >
                <span className="whitespace-nowrap text-base">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>

        {/* CONTACT DESKTOP */}
        <Link
          href="/contact"
          className="
            hidden
            h-[2.5625rem]
            w-[5.75rem]
            shrink-0
            items-center
            justify-center
            gap-[0.3125rem]
            rounded-[0.3125rem]
            bg-slateblue
            p-2.5
            text-white
            transition-all
            duration-200
            hover:bg-[#243bb0]
            lg:flex
          "
        >
          <span className="text-base">Contact</span>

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

        {/* CONTACT + HAMBURGER MOBILE & TABLET */}
        <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3 lg:hidden">

          {/* CONTACT BUTTON */}
          <Link
            href="/contact"
            className="
              flex
              h-[3rem]
              w-[6.25rem]
              shrink-0
              items-center
              justify-center
              gap-[0.3125rem]
              rounded-[0.375rem]
              bg-slateblue
              px-2
              text-white
              transition-all
              duration-200
              hover:bg-[#243bb0]
              sm:h-[3.125rem]
              sm:w-[6.5rem]
            "
          >
            <span className="text-base font-medium">
              Contact
            </span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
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

          {/* HAMBURGER BUTTON */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="
              flex
              h-[3.5rem]
              w-[3.5rem]
              shrink-0
              flex-col
              items-center
              justify-center
              gap-[0.4rem]
              rounded-[0.625rem]
              transition
              duration-200
              hover:bg-black/5
              sm:h-[3.75rem]
              sm:w-[3.75rem]
            "
          >
            <span
              className={`
                block
                h-[0.125rem]
                w-[2rem]
                rounded-full
                bg-black
                transition-all
                duration-300
                ${isOpen ? "translate-y-[0.525rem] rotate-45" : ""}
              `}
            />

            <span
              className={`
                block
                h-[0.125rem]
                w-[2rem]
                rounded-full
                bg-black
                transition-all
                duration-300
                ${isOpen ? "opacity-0" : "opacity-100"}
              `}
            />

            <span
              className={`
                block
                h-[0.125rem]
                w-[2rem]
                rounded-full
                bg-black
                transition-all
                duration-300
                ${isOpen ? "-translate-y-[0.525rem] -rotate-45" : ""}
              `}
            />
          </button>
        </div>
      </div>

      {/* DROPDOWN MENU MOBILE & TABLET */}
      <div
        className={`
          w-full
          overflow-hidden
          border-t
          border-black/5
          bg-white
          transition-all
          duration-300
          ease-in-out
          lg:hidden
          ${
            isOpen
              ? "max-h-[30rem] opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <div
          className="
            flex
            w-full
            flex-col
            bg-white
            px-4
            py-3
            sm:px-6
            md:px-12
          "
        >
          {menuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`
                  flex
                  w-full
                  items-center
                  rounded-[0.625rem]
                  p-3
                  transition-all
                  duration-200
                  md:p-3.5
                  ${
                    isActive
                      ? "bg-slateblue text-white"
                      : "text-black/70 hover:bg-black/5 hover:text-black"
                  }
                `}
              >
                <span className="text-sm sm:text-[0.9375rem] md:text-base">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
