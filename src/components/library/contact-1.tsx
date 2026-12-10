
const ContactUs1 = () => {
  return (
    <section
      className="
        relative
        z-10
        flex
        min-h-[40.75rem]
        w-full
        items-center
        justify-center
        overflow-hidden
        bg-white
        px-4
        py-12
        font-inter
        text-white
        sm:px-6
        lg:px-8
        lg:py-[2.6875rem]
      "
    >
      <div
        className="
          mx-auto
          grid
          w-full
          max-w-[75rem]
          grid-cols-1
          gap-17
          lg:grid-cols-[500fr_531fr]
          lg:gap-[3rem]
          xl:gap-[4rem]
        "
      >
        {/* CONTACT INFORMATION */}
        <div
          className="
            relative
            flex
            min-h-[34.8125rem]
            flex-col
            overflow-hidden
            rounded-[1.25rem]
            bg-[linear-gradient(180deg,#2945C5_49.52%,#14215F)]
            px-7
            py-8
            shadow-[0_0.25rem_0.25rem_rgba(0,0,0,0.25),inset_0_0.25rem_0.25rem_rgba(0,0,0,0.25)]
            sm:px-10
            sm:py-9
            lg:px-[2.625rem]
          "
        >
          <h2
            className="
              text-[1.75rem]
              font-semibold
              [text-shadow:0.5px_0_0_rgba(0,0,0,0.5),0_0.5px_0_rgba(0,0,0,0.5)]
              sm:text-[2rem]
            "
          >
            Contact <span className="text-[#00AEFF]">Information</span>
          </h2>

          <div className="mt-12 flex flex-col gap-7">
            {/* EMAIL */}
            <div className="flex items-start gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.3125rem] bg-white/15">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-6 w-6"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </div>

              <div className="min-w-0">
                <h3 className="font-medium text-[#D3D8E8]">Email</h3>
                <a
                  href="mailto:contact@wiweka-management.com"
                  className="mt-1 block break-all text-sm text-white [text-shadow:0.5px_0_0_rgba(0,0,0,0.35)] hover:text-[#00AEFF] sm:text-[0.875rem]"
                >
                  contact@wiweka-management.com
                </a>
              </div>
            </div>

            {/* PHONE */}
            <div className="flex items-start gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.3125rem] bg-white/15">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-6 w-6"
                >
                  <path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 2-2Z" />
                </svg>
              </div>

              <div>
                <h3 className="font-medium text-[#D3D8E8]">Phone</h3>
                <a
                  href="https://wa.me/628123871353"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm text-white hover:text-[#00AEFF] sm:text-[0.875rem]"
                >
                  +62 8123 871353
                </a>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="flex items-start gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.3125rem] bg-white/15">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-6 w-6"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <div>
                <h3 className="font-medium text-[#D3D8E8]">Address</h3>
                <p className="mt-1 text-sm leading-relaxed text-white [text-shadow:0.5px_0_0_rgba(0,0,0,0.35)] sm:text-[0.875rem]">
                  Jl. Imam Bonjol, Cipta Selaras 12,
                  <br />
                  Denpasar 80119, Bali, Indonesia
                </p>
              </div>
            </div>

            {/* BUSINESS HOURS */}
            <div className="flex items-start gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.3125rem] bg-white/15">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-6 w-6"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </div>

              <div>
                <h3 className="font-medium text-[#D3D8E8]">
                  Business Hours
                </h3>
                <p className="mt-1 text-sm text-white [text-shadow:0.5px_0_0_rgba(0,0,0,0.35)] sm:text-[0.875rem]">
                  Monday-Friday 9:00 AM - 5:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SEND MESSAGE */}
        <div
          className="
            flex
            min-h-[34.75rem]
            flex-col
            rounded-[1.25rem]
            border
            border-[#D1D1D1]
            bg-white
            px-7
            py-8
            text-black
            shadow-[0_0.25rem_0.25rem_rgba(0,0,0,0.25),inset_0_0.25rem_0.25rem_rgba(0,0,0,0.25)]
            sm:px-10
            sm:py-9
            lg:px-[2.75rem]
          "
        >
          <h2 className="text-left text-[1.75rem] font-bold italic sm:text-[2rem]">
            Send us a <span className="text-[#2C44CA]">Message</span>
          </h2>

          <p className="mt-2 text-left text-[0.8125rem] font-semibold text-[#64748B]">
            Fill in the form and our team will get back to you.
          </p>

          <form className="mt-8 flex flex-col">
            {/* NAME */}
            <label
              htmlFor="contact-name"
              className="mb-2 text-sm font-semibold"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Your name"
              required
              className="
                h-[2.6875rem]
                w-full
                rounded-[0.625rem]
                bg-[#DCDCDC]
                px-4
                text-sm
                text-black
                outline-none
                transition
                focus:ring-2
                focus:ring-[#2C44CA]/40
              "
            />

            {/* EMAIL */}
            <label
              htmlFor="contact-email"
              className="mb-2 mt-6 text-sm font-semibold"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="Your email address"
              required
              className="
                h-[2.6875rem]
                w-full
                rounded-[0.625rem]
                bg-[#DCDCDC]
                px-4
                text-sm
                text-black
                outline-none
                transition
                focus:ring-2
                focus:ring-[#2C44CA]/40
              "
            />

            {/* MESSAGE */}
            <label
              htmlFor="contact-message"
              className="mb-2 mt-6 text-sm font-semibold"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Enter your message"
              required
              className="
                min-h-[8.75rem]
                w-full
                resize-none
                rounded-[0.625rem]
                bg-[#DCDCDC]
                px-4
                py-3
                text-sm
                text-black
                outline-none
                transition
                focus:ring-2
                focus:ring-[#2C44CA]/40
              "
            />

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="
                mt-7
                flex
                h-[2.875rem]
                w-full
                items-center
                justify-center
                rounded-[0.625rem]
                bg-[#2C44CA]
                px-5
                text-sm
                font-semibold
                text-white
                shadow-md
                transition-all
                duration-300
                hover:bg-[#243BAA]
                hover:shadow-lg
                active:scale-[0.98]
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactUs1;
