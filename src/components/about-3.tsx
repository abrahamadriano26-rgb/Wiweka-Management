
const About3 = () => {
  const features = [
    {
      number: "01",
      title: "Professional Team",
      description:
        "An experienced and competent team in business management.",
    },
    {
      number: "02",
      title: "Client Focused",
      description:
        "Solutions tailored to the needs and goals of every client.",
    },
    {
      number: "03",
      title: "Growth Oriented",
      description:
        "Helping businesses build stronger and more focused strategies.",
    },
    {
      number: "04",
      title: "Trusted Process",
      description:
        "A structured, transparent, and high-quality work process.",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#091E99] to-[#00AEFF] py-16 text-white sm:py-20 lg:py-12">x``
      {/* CONTAINER */}
      <div className="relative z-10 mx-auto flex min-h-[32.3125rem] max-w-[90rem] flex-col items-center px-6 sm:px-8 lg:px-16">
        {/* HEADER */}
        <div className="text-center">
          <p className="text-sm font-semibold sm:text-base">
            WHY CHOOSE WIWEKA
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight drop-shadow-[0px_0.25rem_0.25rem_rgba(0,0,0,0.25)] sm:text-4xl lg:text-[3rem]">
            More Than A Service,
            <br />
            A Partnership.
          </h2>
        </div>

        {/* CARDS */}
        <div className="mt-12 grid w-full max-w-[63rem] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="relative flex min-h-[12.25rem] flex-col rounded-[0.9375rem] bg-white px-6 pb-6 pt-5 text-black shadow-[0px_0.25rem_0.25rem_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0px_0.5rem_0.9375rem_rgba(0,0,0,0.25)]"
            >

              {/* CONTENT */}
              <div className="mt-7">
                <h3 className="text-sm font-semibold drop-shadow-[0px_0.25rem_0.25rem_rgba(0,0,0,0.25)] sm:text-base">
                  {feature.title}
                </h3>

                <p className="mt-3 text-xs font-medium leading-relaxed text-[#4A4A4A] drop-shadow-[0px_0.125rem_0.25rem_rgba(0,0,0,0.25)]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About3;
  