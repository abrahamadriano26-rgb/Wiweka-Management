import Image from "next/image";

const experiences = [
  {
    period: "2022-now",
    description: "Founder PT Wiweka Widya Paramartha",
  },
  {
    period: "2002-now",
    description: "Founder PT. Dimata SoraJayate",
  },
  {
    period: "2020-now",
    description: "Founder CV Hita Vidya Utama",
  },
  {
    period: "2020-now",
    description: "Founder PT Bali Agro Investama",
  },
  {
    period: "2019-now",
    description: "Founder eSemeton.com",
  },
];

const About2 = () => {
  return (
    <section className="w-full overflow-hidden bg-white py-16 md:py-20">
      <div
        className="
          mx-auto
          flex
          max-w-[75rem]
          flex-col
          items-center
          gap-10
          px-6
          lg:flex-row
          lg:items-center
          lg:gap-24
          lg:px-8
        "
      >
        {/* IMAGE - DESKTOP ONLY */}
        <div className="hidden w-[35%] justify-center lg:flex">
          <div
            className="
              relative
              h-[23rem]
              w-[23rem]
              overflow-hidden
              rounded-[2.5rem]
              shadow-[0px_0.25rem_0.25rem_#00c3d0]
            "
          >
            <Image
              src="/Logo about.png"
              alt="Dipl.-Ing. I Ketut Kartika Tanjana"
              fill
              priority
              sizes="368px"
              className="object-cover"
            />
          </div>
        </div>

        {/* CONTENT */}
        <div className="w-full lg:w-[65%]">
          {/* POSITION */}
          <p className="mb-3 text-sm font-medium text-[#2D4AA2]">
            Founder & CEO
          </p>

          {/* NAME */}
          <h2
            className="
              text-[2rem]
              font-medium
              leading-[1.2]
              tracking-tight
              text-black
              [text-shadow:0px_0.25rem_0.25rem_rgba(0,0,0,0.25)]
              sm:text-[2.5rem]
            "
          >
            Dipl.-Ing. I Ketut Kartika Tanjana
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mt-5
              max-w-[38rem]
              text-[0.9375rem]
              font-light
              leading-[1.75rem]
              text-gray-700
              sm:text-base
            "
          >
            A visionary entrepreneur with over two decades of experience in
            technology and business development. Leading multiple successful
            ventures across Indonesia.
          </p>

          {/* EXPERIENCE */}
          <div className="mt-8 flex flex-col gap-3">
            {experiences.map((item) => (
              <div
                key={item.description}
                className="
                  flex
                  min-h-[2.75rem]
                  flex-col
                  items-start
                  gap-2
                  rounded-[0.625rem]
                  border
                  border-gray-200
                  bg-white
                  px-3
                  py-2
                  sm:flex-row
                  sm:items-center
                  sm:gap-5
                  drop-shadow-[0px_0.125rem_0.25rem_rgba(0,0,0,0.25)]
                "
              >
                {/* PERIOD */}
                <span
                  className="
                    inline-flex
                    min-w-[5.8125rem]
                    items-center
                    justify-center
                    rounded-[0.3125rem]
                    bg-gray-200
                    px-2
                    py-1
                    text-sm
                    font-medium
                    text-[#2D4AA2]
                  "
                >
                  {item.period}
                </span>

                {/* DESCRIPTION */}
                <p
                  className="
                    text-sm
                    font-light
                    leading-6
                    text-black
                    sm:text-[0.9375rem]
                  "
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About2;