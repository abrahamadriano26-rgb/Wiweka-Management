export default function AboutTitle() {
  return (
    <section
      id="about"
      className="
        relative
        isolate
        flex
        min-h-[21.75rem]
        w-full
        items-center
        justify-center
        overflow-hidden
        bg-[linear-gradient(90deg,#2d4aa2,#111c3c)]
        px-6
        py-16
        font-inter
        text-center
        text-white
      "
    >
      {/* Background decoration */}
      <div
        className="
          pointer-events-none
          absolute
          -left-32
          top-0
          -z-10
          h-80
          w-80
          rounded-full
          bg-blue-400/10
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          right-0
          -z-10
          h-96
          w-96
          rounded-full
          bg-sky-300/10
          blur-3xl
        "
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto w-full max-w-[60rem]">

        {/* Small label */}
        <span
          className="
            mb-5
            inline-flex
            items-center
            gap-3
            rounded-full
            border
            border-white/20
            bg-white/10
            px-4
            py-2
            text-sm
            font-bold
            tracking-wide
            text-white
            backdrop-blur-md
          "
        >
          <span className="h-2 w-2 rounded-full bg-deepskyblue" />
          ABOUT WIWEKA
        </span>

        {/* Main heading */}
        <h1
          className="
            animate-fade-up
            mb-5
            font-inter
            text-[2.5rem]
            font-bold
            leading-[1.2]
            tracking-tight
            text-white
            [filter:drop-shadow(0px_0.25rem_0.25rem_rgba(0,0,0,0.25))]
            sm:text-5xl
            lg:text-[4rem]
          "
        >
          Your Trusted Partner For
          <br />
          <span className="text-darkturquoise">
            Business
          </span>{" "}
          <span className="text-deepskyblue">
            Growth.
          </span>
        </h1>

        {/* Description */}
        <p
          className="
            mx-auto
            max-w-[48rem]
            text-sm
            leading-7
            text-lavender
            [text-shadow:0px_0.125rem_0.25rem_rgba(0,0,0,0.25)]
            sm:text-base
            lg:text-lg
          "
        >
          Learn about Wiweka Management and our commitment to supporting
          business growth.
        </p>
      </div>
    </section>
  );
}