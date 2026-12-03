const ContactUs2 = () => {
  return (
    <section
      className="
        relative
        isolate
        flex
        min-h-[58.125rem]
        w-full
        flex-col
        items-center
        overflow-hidden
        bg-white
        px-4
        py-[3.6875rem]
        sm:px-8
        md:px-12
        lg:px-20
        font-inter
        text-black
        shadow-[0_0.625rem_2.5rem_rgba(0,0,0,0.25)]
      "
    >
      {/* Title */}
      <h1
        className="
          relative
          z-10
          m-0
          text-center
          text-[2rem]
          font-semibold
          leading-tight
          sm:text-[2.5rem]
        "
      >
        <span>Find </span>
        <span className="text-[#2C44CA]">Our</span>
        <span> Office</span>
      </h1>

      {/* Description */}
      <p
        className="
          relative
          z-10
          mt-[1.5rem]
          max-w-[48rem]
          text-center
          text-[0.8125rem]
          font-light
          leading-relaxed
          text-gray-600
          sm:text-sm
        "
      >
        Drop by for a face-to-face consultation. Book a time in advance
        so our team is ready to welcome you.
      </p>

      {/* Google Maps */}
      <div
        className="
          relative
          z-10
          mt-[2.5rem]
          h-[20rem]
          w-full
          max-w-[80rem]
          overflow-hidden
          rounded-[0.625rem]
          border
          border-gray-200
          shadow-[0_0.25rem_1rem_rgba(0,0,0,0.1)]
          sm:h-[28rem]
          md:h-[34rem]
          lg:h-[40.5625rem]
        "
      >
        <iframe
          src="https://www.google.com/maps?q=Jl.%20Imam%20Bonjol%2C%20Cipta%20Selaras%2012%2C%20Denpasar%2080119%2C%20Bali%2C%20Indonesia&output=embed"
          className="h-full w-full"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="Wiweka Management Office Location"
        />
      </div>
    </section>
  );
};

export default ContactUs2;