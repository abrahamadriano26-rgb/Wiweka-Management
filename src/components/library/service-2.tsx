"use client";

import { useState } from "react";
import Image from "next/image";

const OurService2 = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const services = [
    {
      image: "/service 1.png",
      alt: "Accounting and Bookkeeping",
      title: "Accounting and Bookkeeping",
      shortDescription:
        "Managing financial records, transactions, and accurate reports.",
      description:
        "We offer comprehensive accounting and bookkeeping services to help your business stay organized, accurate, and fully compliant. This service covers daily transaction recording, bank reconciliation, accounts payable and receivable management, and the preparation of monthly and annual financial reports — including balance sheets, income statements, and cash flow reports.\n\nBacked by a team experienced in handling businesses across Indonesia, you no longer need to worry about managing your own books or keeping up with Indonesian accounting standards (PSAK). We make sure every transaction is recorded correctly and your reports are always ready — whether for management review, investors, or tax purposes.",
    },
    {
      image: "/service 2.png",
      alt: "Tax Planning and Reporting",
      title: "Tax Planning and Reporting",
      shortDescription:
        "Managing tax planning, calculations, administration, and reporting.",
      description:
        "We offer strategic tax planning and reporting services to help your business stay compliant while minimizing unnecessary tax burdens. This service covers monthly and annual tax calculations, tax return preparation and filing, tax planning strategies tailored to your business structure, and ongoing monitoring of regulatory changes that may affect your obligations.",
    },
    {
      image: "/service 3.png",
      alt: "Business Consulting and Audit Support",
      title: "Business Consulting and Audit Support",
      shortDescription:
        "Supporting business performance, decisions, and improvements.",
      description:
        "We offer business consulting and audit support services to help you make sound decisions and stay prepared for every stage of your business journey. This service includes financial and operational advisory, business process improvement, financial statement review prior to audit, and direct assistance during the audit process — from document preparation to liaising with external auditors.",
    },
  ];

  const isExpanded = activeIndex !== null;

  return (
    <section
      className="
        w-full
        overflow-hidden
        bg-gradient-to-b
        from-[#1F4287]
        from-0%
        via-white
        via-[35.1%]
        to-white
        px-4
        py-12
        sm:px-6
        sm:py-14
        md:px-8
        md:py-16
        lg:px-12
        lg:py-14
      "
    >
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-[77.375rem]
          flex-col
          items-stretch
          gap-6
          lg:flex-row
          lg:gap-5
        "
      >
        {services.map((service, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={service.title}
              className={`
                flex
                w-full
                min-w-0
                flex-col
                overflow-hidden
                rounded-[0.9375rem]
                border
                border-black
                bg-gradient-to-b
                from-[#005299]
                from-[13.94%]
                to-[#00AEFF]
                text-white
                shadow-[inset_0px_0.25rem_0.25rem_rgba(0,0,0,0.25)]
                transition-all
                duration-500
                ease-in-out
                lg:min-h-[23.75rem]
                ${
                  isActive
                    ? "lg:flex-[2.2]"
                    : isExpanded
                      ? "lg:flex-1"
                      : "lg:flex-1"
                }
              `}
            >
              {isActive ? (
                <div className="flex w-full flex-1 flex-col lg:flex-row">
                  {/* FOTO DAN JUDUL */}
                  <div className="flex w-full shrink-0 flex-col lg:w-[42%]">
                    <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:aspect-[2/1] lg:aspect-auto lg:h-[10.5rem]">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        unoptimized
                        sizes="(max-width: 1024px) 100vw, 35vw"
                        className="object-cover object-center"
                      />
                    </div>

                    <div className="flex flex-1 items-center justify-center px-5 py-5 text-center lg:min-h-[13.25rem]">
                      <h3 className="text-base font-medium leading-snug sm:text-lg">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* PENJELASAN LENGKAP */}
                  <div
                    className="
                      flex
                      flex-1
                      flex-col
                      justify-center
                      border-t
                      border-white/30
                      px-6
                      py-7
                      lg:border-l
                      lg:border-t-0
                      lg:px-7
                    "
                  >
                    <p className="whitespace-pre-line text-sm font-medium leading-[1.8] sm:text-base">
                      {service.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveIndex(null)}
                      className="
                        mt-7
                        self-start
                        text-sm
                        font-semibold
                        underline
                        underline-offset-4
                        transition
                        hover:text-[#E8E085]
                      "
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex w-full flex-1 flex-col">
                  {/* FOTO */}
                  <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:aspect-[2/1] lg:aspect-auto lg:h-[10.5rem]">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* JUDUL DAN DESKRIPSI */}
                  <div className="flex flex-1 flex-col items-center px-4 py-5 text-center">
                    <h3 className="text-base font-medium leading-snug sm:text-lg">
                      {service.title}
                    </h3>

                    {!isExpanded && (
                      <p className="mt-4 text-xs font-medium leading-relaxed text-white/90 sm:text-sm">
                        {service.shortDescription}
                      </p>
                    )}

                    {/* TOMBOL READ MORE */}
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="
                        mt-auto
                        pt-5
                        text-sm
                        font-semibold
                        underline
                        underline-offset-4
                        transition
                        hover:text-[#E8E085]
                      "
                    >
                      Read more
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OurService2;
