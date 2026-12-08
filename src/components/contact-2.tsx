
const ContactUs2 = () => {
  return (
    <section
      className="
        relative
        isolate
        flex
        min-h-0
        w-full
        flex-col
        items-center
        overflow-hidden
        bg-white
        px-[1.375rem]
        py-[2.875rem]
        font-inter
        text-black
        shadow-[0_0.625rem_2.5rem_rgba(0,0,0,0.25)]
        sm:px-8
        sm:py-12
        md:px-12
        md:py-14
        lg:min-h-[58.125rem]
        lg:px-20
        lg:py-[3.6875rem]
      "
    >
      {/* Title */}
      <h1
        className="
          relative
          z-10
          m-0
          text-center
          text-[clamp(2rem,6.8vw,2.375rem)]
          font-semibold
          leading-tight
          sm:text-[2.25rem]
          md:text-[2.5rem]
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
          mt-[1.125rem]
          w-full
          max-w-[48rem]
          text-center
          text-[clamp(1rem,3.7vw,1.25rem)]
          font-light
          leading-[1.3]
          text-gray-600
          sm:mt-5
          sm:text-sm
          sm:leading-relaxed
          md:mt-[1.5rem]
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
          mt-[1.375rem]
          h-[clamp(15rem,47vw,16.125rem)]
          w-full
          max-w-[80rem]
          overflow-hidden
          rounded-[0.125rem]
          border
          border-gray-200
          shadow-[0_0.25rem_1rem_rgba(0,0,0,0.1)]
          sm:mt-8
          sm:h-[24rem]
          sm:rounded-[0.625rem]
          md:mt-9
          md:h-[30rem]
          lg:mt-[2.5rem]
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
