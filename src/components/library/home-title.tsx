import Image from "next/image";

const titleLines = [
  [
    { text: "We provide", color: "text-white" },
    { text: "expert", color: "text-deepskyblue" },
  ],
  [
    { text: "management of accounting", color: "text-deepskyblue" },
  ],
  [
    { text: "and tax", color: "text-deepskyblue" },
    { text: "for businesses and", color: "text-white" },
  ],
  [
    { text: "individuals.", color: "text-white" },
  ],
];

export default function HomeTitle() {
  let wordIndex = 0;

  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        bg-[radial-gradient(circle_at_center,#1E5AB8,#143E8E_50%,#0A205F)]

      "
    >
      <div
        className="
          relative
          mx-auto
          flex
          min-h-[50rem]
          max-w-[90rem]
          flex-col
          px-5
          pb-12
          pt-20
          sm:px-8
          md:px-12
          lg:min-h-[56.625rem]
          lg:flex-row
          lg:items-start
          lg:px-20
          lg:pb-0
          lg:pt-0
        "
      >
        {/* HERO CONTENT */}
        <div
          className="
            relative
            z-10
            w-full
            lg:absolute
            lg:left-[5rem]
            lg:top-[16.9375rem]
            lg:w-[56.25rem]
          "
        >
          {/* HERO TITLE */}
          <h1
            className="
              font-inter
              text-[2.125rem]
              font-bold
              leading-[1.2]
              text-white
              [filter:drop-shadow(0_0.25rem_0.25rem_rgba(0,0,0,0.25))]
              sm:text-[2.75rem]
              md:text-[3.25rem]
              lg:text-[3.375rem]
            "
          >
            {titleLines.map((line, lineIndex) => (
              <span
                key={lineIndex}
                className="block whitespace-normal lg:whitespace-nowrap"
              >
                {line.map((segment, segmentIndex) => (
                  <span
                    key={segmentIndex}
                    className={segment.color}
                  >
                    {segment.text.split(" ").map((word, index) => {
                      const delay = wordIndex * 0.12;
                      wordIndex++;

                      return (
                        <span
                          key={`${lineIndex}-${segmentIndex}-${index}`}
                          className="
                            mr-[0.16em]
                            inline-block
                            overflow-hidden
                            align-bottom
                            pb-[0.08em]
                          "
                        >
                          <span
                            className="hero-word inline-block"
                            style={{
                              animationDelay: `${delay}s`,
                            }}
                          >
                            {word}
                          </span>
                        </span>
                      );
                    })}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              mt-7
              max-w-[40rem]
              font-sf-pro
              text-sm
              leading-[1.7]
              text-lavender
              sm:text-base
              md:text-lg
              lg:absolute
              lg:left-0
              lg:top-[18.75rem]
              lg:mt-0
              lg:w-[40.0625rem]
              lg:text-xl
            "
          >
            At Wiweka Management, we provide reliable accounting,
            tax, and business consulting solutions tailored to your
            business needs. Our experienced team helps you stay
            compliant, manage your finances efficiently, and move
            forward with confidence.
          </p>
        </div>

        {/* HERO IMAGE */}
        <div
          className="
            relative
            z-0
            mx-auto
            mt-10
            w-full
            max-w-[25rem]
            sm:max-w-[27.5rem]
            lg:absolute
            lg:bottom-[10.75rem]
            lg:left-[56.875rem]
            lg:mt-0
            lg:w-[27.4375rem]
            lg:max-w-none
          "
        >
          <Image
            src="/home 1.png"
            alt="Wiweka Management accounting services"
            width={380}
            height={570}
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 439px"
            className="
              h-auto
              w-full
              rounded-[0.625rem]
              object-cover
              drop-shadow[0_0.25rem_0.25rem_rgba(0,0,0,0.25)]
              lg:h-[41.1875rem]
              lg:w-[27.4375rem]
            "
          />
        </div>
      </div>
    </section>
  );
}