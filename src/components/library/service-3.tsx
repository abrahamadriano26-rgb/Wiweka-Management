
"use client";

import { useState } from "react";

const OurService3 = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const features = [
    {
      title: "Professional Team",
      shortDescription: "Experienced people, ready to help",
      description:
        "Our experienced team is ready to provide the best solutions for your business.",
      points: [
        "Hands-on, experienced consultants",
        "Clear communication at every step",
        "Solutions built around your goals",
      ],
      icon: "users",
    },
    {
      title: "Trusted Service",
      shortDescription: "Reliable and accurate, every time",
      description:
        "We deliver reliable and accurate services tailored to your business needs.",
      points: [
        "Reliable and accurate service",
        "Personalized business support",
        "Professional assistance at every step",
      ],
      icon: "shield",
    },
    {
      title: "Business Growth",
      shortDescription: "Strategic insights for lasting results",
      description:
        "We support your business with strategic insights to achieve sustainable growth.",
      points: [
        "Strategic business insights",
        "Better decision-making support",
        "Solutions for sustainable growth",
      ],
      icon: "chart",
    },
  ];

  const activeFeature = features[activeIndex];

  return (
    <section
      className="
        flex
        min-h-[44.3125rem]
        w-full
        items-center
        overflow-hidden
        [background:linear-gradient(-77.73deg,#2c44ca,#334dde_50%,#162164)]
        px-5
        py-14
        font-inter
        text-white
        sm:px-8
        sm:py-16
        md:px-12
        lg:px-[5rem]
        lg:py-[4.375rem]
      "
    >
      <div
        className="
          mx-auto
          grid
          w-full
          max-w-[75rem]
          grid-cols-1
          items-center
          gap-12
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-[3.75rem]
        "
      >
        {/* KOLOM KIRI */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h2
            className="
              m-0
              text-[2.5rem]
              font-semibold
              leading-[1.1]
              [text-shadow:0_0.25rem_0.25rem_rgba(0,0,0,0.25)]
              sm:text-[3rem]
              md:text-[3.5rem]
              lg:text-[4rem]
            "
          >
            Why choose
            <br />
            Wiweka
            <br />
            Management?
          </h2>

          <p
            className="
              mt-7
              max-w-[35rem]
              text-sm
              font-normal
              leading-[1.4]
              text-white/90
              sm:text-base
              lg:mt-[3.125rem]
            "
          >
            We provide professional, reliable, and personalized business
            solutions to support your company&apos;s sustainable growth.
          </p>
        </div>

        {/* KOLOM KANAN */}
        <div className="flex w-full flex-col gap-4">
          {/* TIGA CARD ATAS - SELALU TAMPIL */}
          <div className="flex flex-col gap-4">
            {features.map((feature, index) => {
              const isActive = activeIndex === index;

              return (
                <button
                  key={feature.title}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`
                    flex
                    min-h-[5.5rem]
                    w-full
                    items-center
                    gap-5
                    rounded-[1.25rem]
                    border
                    px-6
                    py-3
                    text-left
                    shadow-[0_0.125rem_0.5rem_rgba(0,0,0,0.08)]
                    transition-all
                    duration-300
                    sm:px-7
                    ${
                      isActive
                        ? "border-white/20 bg-white/15"
                        : "border-white/10 bg-white/10 hover:bg-white/20"
                    }
                  `}
                >
                  {/* ICON */}
                  <div className="flex h-[3.125rem] w-[3.125rem] shrink-0 items-center justify-center text-[#080D25]">
                    {feature.icon === "users" && (
                      <svg
                        viewBox="0 0 48 48"
                        fill="currentColor"
                        className="h-[2.5rem] w-[2.5rem]"
                        aria-hidden="true"
                      >
                        <circle cx="24" cy="14" r="7" />
                        <circle cx="10" cy="19" r="5" />
                        <circle cx="38" cy="19" r="5" />
                        <path d="M10 27c-5 0-9 3.2-9 7v4h17v-4c0-3.2-3.5-7-8-7Zm28 0c-4.5 0-9 3.8-9 7v4h18v-4c0-3.8-4-7-9-7ZM24 24c-7 0-12 4.5-12 9v5h24v-5c0-4.5-5-9-12-9Z" />
                      </svg>
                    )}

                    {feature.icon === "shield" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-[2.5rem] w-[2.5rem]"
                        aria-hidden="true"
                      >
                        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    )}

                    {feature.icon === "chart" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-[2.5rem] w-[2.5rem]"
                        aria-hidden="true"
                      >
                        <path d="M3 3v18h18" />
                        <path d="m7 14 4-4 4 3 6-7" />
                        <path d="M17 6h4v4" />
                      </svg>
                    )}
                  </div>

                  {/* JUDUL DAN DESKRIPSI */}
                  <div className="min-w-0 flex-1">
                    <h3 className="m-0 text-base font-semibold leading-tight sm:text-lg">
                      {feature.title}
                    </h3>

                    <p className="mt-1.5 text-xs font-normal leading-tight text-white/80 sm:text-sm">
                      {feature.shortDescription}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* CARD DETAIL DI BAWAH */}
          <div
            key={activeFeature.title}
            className="
              min-h-[16.8125rem]
              w-full
              rounded-[1.25rem]
              bg-[#17218F]
              px-5
              py-5
              shadow-[0_0.1875rem_0.625rem_rgba(0,0,0,0.15)]
              sm:px-6
              sm:py-6
            "
          >
            <h3
              className="
                m-0
                text-xl
                font-semibold
                leading-tight
                [text-shadow:0_0.0625rem_0_rgba(0,0,0,0.2)]
                sm:text-[1.5rem]
              "
            >
              {activeFeature.title}
            </h3>

            <p
              className="
                mt-3
                max-w-[35rem]
                text-sm
                font-semibold
                leading-[1.45]
                text-white
                sm:text-base
              "
            >
              {activeFeature.description}
            </p>

            {/* DETAIL POINT */}
            <div className="mt-5 flex flex-col gap-3">
              {activeFeature.points.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3"
                >
                  <span
                    className="
                      flex
                      h-[1.125rem]
                      w-[1.125rem]
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-[#00B83F]
                      text-xs
                      font-bold
                      text-[#073B1A]
                    "
                  >
                    ✓
                  </span>

                  <p className="m-0 text-xs font-semibold leading-tight sm:text-sm">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurService3;
