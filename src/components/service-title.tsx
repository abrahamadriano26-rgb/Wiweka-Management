
const OurServiceTitle = () => {
  return (
    <section
      className="
        relative
        flex
        min-h-[15.9375rem]
        w-full
        flex-col
        items-center
        overflow-hidden
        bg-gradient-to-b
        from-[#071E3D]
        to-[#1F4287]
        px-4
        py-10
        text-center
        font-inter
        text-white
        sm:px-6
        sm:py-11
        md:px-8
        md:py-12
        lg:px-12
        lg:py-[3.375rem]
      "
    >
      {/* JUDUL */}
      <h1
        className="
          m-0
          text-[2.25rem]
          font-bold
          leading-[1.1]
          [text-shadow:0_0.25rem_0.25rem_rgba(0,0,0,0.25)]
          sm:text-[2.5rem]
          md:text-[2.8125rem]
          lg:text-[4rem]
        "
      >
        OUR SERVICE
      </h1>

      {/* GARIS */}
      <div
        className="
          mt-6
          h-[0.0625rem]
          w-[8.75rem]
          bg-white
          opacity-80
          sm:mt-7
          sm:w-[10rem]
          md:mt-8
          md:w-[11.25rem]
          lg:mt-[2.125rem]
          lg:w-[12.5rem]
        "
      />

      {/* DESKRIPSI */}
      <p
        className="
          mt-6
          max-w-[20rem]
          text-[0.8125rem]
          font-normal
          leading-normal
          sm:mt-7
          sm:max-w-[31.25rem]
          sm:text-[0.875rem]
          md:mt-8
          md:max-w-[43.75rem]
          md:text-[0.9375rem]
          lg:mt-[2.375rem]
          lg:max-w-[62.5rem]
          lg:text-base
        "
      >
        Accounting services and professional consultations designed to help
        your business develop.
      </p>
    </section>
  );
};

export default OurServiceTitle;
