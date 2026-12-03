import Image from "next/image";

const services = [
  {
    id: "accounting",
    category: "ACCOUNTING",
    title: "Accounting and Bookkeeping",
    description:
      "We help businesses manage financial records, transactions, and accurate financial reports.",
    image: "/service 1.png",
    alt: "Accounting and bookkeeping services",
  },
  {
    id: "tax-services",
    category: "TAX SERVICES",
    title: "Tax Planning and Reporting",
    description:
      "We assist with tax planning, calculation, administration, and reporting.",
    image: "/service 2.png",
    alt: "Tax planning and reporting services",
  },
  {
    id: "business-advisory",
    category: "BUSINESS ADVISORY",
    title: "Business Consulting and Audit Support",
    description:
      "We help businesses improve performance, make informed decisions, and overcome challenges.",
    image: "/service 3.png",
    alt: "Business consulting services",
  },
];

export default function OurServiceDesktop() {
  return (
    <section
      id="services"
      className="
        service-section
        w-full
        bg-aliceblue
        px-5
        py-12
        text-steelblue
        sm:px-8
        md:px-12
        lg:px-16
        lg:py-12
      "
    >
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-[90rem]
          flex-col
          gap-7
        "
      >
        {/* SECTION HEADING */}
        <div className="flex flex-col items-start gap-3">
          <p className="text-xs font-semibold leading-[1.125rem] tracking-[0.125rem]">
            WHAT WE DO
          </p>

          <h2
            className="
              text-[2rem]
              font-semibold
              leading-tight
              tracking-[-0.09375rem]
              text-midnightblue
              sm:text-[2.5rem]
            "
          >
            Our Service
          </h2>

          <p className="text-sm leading-[1.75rem] text-slategray sm:text-lg">
            Practical expertise. A stronger foundation for your business.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div
          className="
            grid
            grid-cols-1
            gap-5
            sm:gap-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="
                service-card
                flex
                min-w-0
                flex-col
                overflow-hidden
                rounded-[1.25rem]
                bg-white
                shadow-[0_0.25rem_0.75rem_rgba(0,0,0,0.06)]
              "
              style={{
                animationDelay: `${index * 0.2}s`,
              }}
            >
              {/* IMAGE */}
              <div
                className="
                  relative
                  h-[11.25rem]
                  w-full
                  overflow-hidden
                "
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="
                    (max-width: 767px) 100vw,
                    (max-width: 1023px) 50vw,
                    33vw
                  "
                  className="
                    object-cover
                    transition-transform
                    duration-500
                    hover:scale-105
                  "
                />
              </div>

              {/* CONTENT */}
              <div
                className="
                  flex
                  flex-1
                  flex-col
                  items-start
                  gap-3
                  p-5
                  sm:p-6
                "
              >
                <p className="text-[0.6875rem] font-semibold leading-[1.125rem] tracking-[0.075rem] text-steelblue">
                  {service.category}
                </p>

                <h3
                  className="
                    min-h-[3.5rem]
                    text-xl
                    font-semibold
                    leading-7
                    text-midnightblue
                    sm:text-[1.375rem]
                  "
                >
                  {service.title}
                </h3>

                <p
                  className="
                    min-h-[4.5rem]
                    text-sm
                    leading-6
                    text-slategray
                    sm:text-base
                  "
                >
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}
        <div
          className="
            flex
            flex-col
            items-stretch
            gap-5
            pt-2
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p className="text-sm font-medium leading-[1.375rem] text-slategray">
            Accounting. Tax. Business advisory.
          </p>

          <a
            href="/service#service-details"
            className="
              inline-flex
              w-full
              items-center
              justify-center
              rounded-xl
              bg-midnightblue
              px-7
              py-3.5
              text-sm
              font-semibold
              text-white
              shadow-[0_0.25rem_0.25rem_rgba(0,0,0,0.25)]
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-steelblue
              sm:w-auto
            "
          >
            Read more
          </a>
        </div>
      </div>
    </section>
  );
}