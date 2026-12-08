
const ContactTitle = () => {
  return (
    <section
      className="
        relative
        flex
        min-h-[32.125rem]
        w-full
        items-center
        overflow-hidden
        rounded-[0.3125rem]
        bg-[radial-gradient(ellipse_35rem_28rem_at_100%_0%,#00C3D0_1.44%,#70DDE5_61.37%,#FFFFFF_100%)]
        px-5
        py-14
        font-inter
        text-left
        text-[#2C44CA]
        sm:px-8
        sm:py-16
        md:px-12
        lg:px-[10rem]
        lg:py-[5.625rem]
      "
    >
      {/* DEKORASI KANAN */}
      <div
        className="
          pointer-events-none
          absolute
          -right-[8rem]
          -top-[7.5rem]
          hidden
          h-[22.5rem]
          w-[22.5rem]
          rounded-full
          border-[0.5rem]
          border-white/20
          lg:block
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-[3rem]
          -top-[11.25rem]
          hidden
          h-[22.5rem]
          w-[22.5rem]
          rounded-full
          border-[0.5rem]
          border-white/15
          lg:block
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-[9.75rem]
          -top-[2.5625rem]
          hidden
          h-[22.5rem]
          w-[22.5rem]
          rounded-full
          border-[0.5rem]
          border-white/25
          lg:block
        "
      />

      {/* KONTEN */}
      <div
        className="
          relative
          z-10
          mx-auto
          flex
          w-full
          max-w-[75rem]
          flex-col
          items-center
          text-center
          lg:mx-0
          lg:items-start
          lg:text-left
        "
      >
        {/* LABEL */}
        <span
          className="
            text-sm
            font-bold
            sm:text-base
          "
        >
          Get in touch
        </span>

        {/* JUDUL */}
        <h1
          className="
            mt-3
            max-w-[48rem]
            text-[2.5rem]
            font-semibold
            leading-[1.1]
            text-black
            sm:text-[3.25rem]
            md:text-[3.75rem]
            lg:text-[4.25rem]
          "
        >
          Let&apos;s talk about
          <br />
          your{" "}
          <span className="text-[#2C44CA]">
            business.
          </span>
        </h1>

        {/* DESKRIPSI */}
        <p
          className="
            mt-7
            max-w-[42rem]
            text-[0.8125rem]
            font-semibold
            leading-[1.7]
            text-[#64748B]
            sm:text-sm
            md:text-base
          "
        >
          Have a question or need professional accounting assistance? Our
          team is ready to understand your needs and help you find the
          right solution.
        </p>
      </div>
    </section>
  );
};

export default ContactTitle;
