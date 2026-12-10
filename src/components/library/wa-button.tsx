const WhatsAppButton = () => {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[90rem]">
      <a
        href="https://wa.me"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="
          pointer-events-auto
          float-right
          mb-5
          mr-5
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          bg-[#25D366]
          text-white
          shadow-lg
          transition-all
          duration-300
          hover:scale-110
          hover:bg-[#20BA5A]
          active:scale-95
          sm:mb-7
          sm:mr-7
          sm:h-14
          sm:w-14
          lg:mb-9
          lg:mr-9
          lg:h-16
          lg:w-16
        "
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
          aria-hidden="true"
        >
          <path d="M16.01 3C8.84 3 3.01 8.82 3.01 15.99c0 2.29.6 4.53 1.74 6.51L3 29l6.67-1.75a12.96 12.96 0 0 0 6.34 1.65h.01C23.18 28.9 29 23.08 29 15.91A12.9 12.9 0 0 0 16.01 3Zm0 23.73h-.01a10.8 10.8 0 0 1-5.5-1.51l-.4-.24-3.96 1.04 1.06-3.86-.26-.42a10.75 10.75 0 0 1-1.65-5.75C5.29 10.04 10.07 5.27 16.01 5.27a10.66 10.66 0 0 1 7.59 3.15 10.65 10.65 0 0 1 3.14 7.59c0 5.94-4.79 10.72-10.73 10.72Zm5.88-8.03c-.32-.16-1.87-.92-2.16-1.02-.29-.11-.5-.16-.71.16-.21.32-.81 1.02-.99 1.23-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.25-.61-.51-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.63s1.14 3.05 1.3 3.26c.16.21 2.23 3.4 5.4 4.77.75.32 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.87-.76 2.13-1.5.26-.74.26-1.37.18-1.5-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </a>
    </div>
  );
};

export default WhatsAppButton;
