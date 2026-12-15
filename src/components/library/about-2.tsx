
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
    <section className="w-full overflow-hidden bg-white py-12 sm:py-16 md:py-20">
      <div
        className="
          mx-auto
          flex
          max-w-[75rem]
          flex-col
          items-center
          gap-8
          px-4
          sm:px-6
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
          <p className="mb-2 text-center text-sm font-medium text-[#2D4AA2] lg:text-left">
            Founder & CEO
          </p>

          {/* NAME */}
          <h2
            className="
              mx-auto
              max-w-[30rem]
              text-center
              text-[2rem]
              font-medium
              leading-[1.2]
              tracking-tight
              text-black
              [text-shadow:0px_0.25rem_0.25rem_rgba(0,0,0,0.25)]
              sm:text-[2.5rem]
              lg:mx-0
              lg:max-w-none
              lg:text-left
            "
          >
            Dipl.-Ing. I Ketut Kartika Tanjana
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mx-auto
              mt-4
              max-w-[38rem]
              text-center
              text-[0.875rem]
              font-light
              leading-[1.5625rem]
              text-black
              [text-shadow:0px_0.125rem_0.25rem_rgba(0,0,0,0.25)]
              sm:text-base
              lg:mx-0
              lg:mt-5
              lg:text-left
              lg:text-gray-700
              lg:shadow-none
            "
          >
            A visionary entrepreneur with over two decades of experience in
            technology and business development. Leading multiple successful
            ventures across Indonesia.
          </p>

          {/* TIMELINE TITLE - MOBILE */}
          <h3 className="mb-4 mt-7 text-center text-base font-bold text-black lg:hidden">
            Entrepreneurship Timeline
          </h3>

          {/* EXPERIENCE */}
          <div className="mt-7 flex flex-col gap-3 lg:mt-8">
            {experiences.map((item) => (
              <div
                key={item.description}
                className="
                  flex
                  min-h-[2.5rem]
                  w-full
                  flex-row
                  items-center
                  gap-3
                  rounded-[0.625rem]
                  border
                  border-gray-200
                  bg-white
                  px-3
                  py-2
                  shadow-[0px_0.125rem_0.25rem_rgba(0,0,0,0.20)]
                  sm:gap-5
                "
              >
                {/* PERIOD */}
                <span
                  className="
                    inline-flex
                    min-w-[5.8125rem]
                    shrink-0
                    items-center
                    justify-center
                    rounded-[0.3125rem]
                    bg-gray-200
                    px-2
                    py-1
                    text-[0.8125rem]
                    font-medium
                    leading-[1.5625rem]
                    text-[#2D4AA2]
                    sm:text-sm
                  "
                >
                  {item.period}
                </span>

                {/* DESCRIPTION */}
                <p
                  className="
                    text-[0.8125rem]
                    font-light
                    leading-[1.4]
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
