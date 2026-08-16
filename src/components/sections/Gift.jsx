import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Gift() {
  const rootRef = useRef(null);

  // ========================================
  // GIFT ENTRANCE
  // ========================================

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        // ========================================
        // TITLE
        // ========================================

        .fromTo(
          ".gift-title",
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
        )

        // ========================================
        // DESCRIPTION
        // ========================================

        .fromTo(
          ".gift-description",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          "-=0.4",
        )

        // ========================================
        // GIFT CONTENT
        // ========================================

        .fromTo(
          ".gift-content",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          "-=0.3",
        );
    }, rootRef);

    return () => {
      context.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="
        flex
        h-full
        w-full
        items-center
        px-6
      "
    >
      <main className="w-full">

        {/* ======================================== */}
        {/* TITLE */}
        {/* ======================================== */}

        <h1
          className="
            gift-title
            font-display
            text-5xl
            font-light
            leading-[0.95]
            tracking-[-0.04em]
          "
        >
          A little
          <br />
          something.
        </h1>


        {/* ======================================== */}
        {/* DESCRIPTION */}
        {/* ======================================== */}

        <p
          className="
            gift-description
            mt-7
            max-w-[300px]
            text-sm
            leading-6
            text-stone-600
          "
        >
          Doa dan kehadiran Anda adalah hadiah
          yang paling berarti bagi kami.
        </p>


        {/* ======================================== */}
        {/* GIFT CONTENT */}
        {/* ======================================== */}

        <div
          className="
            gift-content
            mt-10
            border-t
            border-stone-300
            pt-6
          "
        >

          {/* ======================================== */}
          {/* BANK */}
          {/* ======================================== */}

          <div>

            <p
              className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.18em]
                text-stone-500
              "
            >
              Wedding Gift
            </p>

            <p className="mt-4 font-display text-3xl font-light">
              Bank BCA
            </p>

            <p className="mt-2 text-sm text-stone-600">
              1234567890
            </p>

            <p className="mt-1 text-xs text-stone-500">
              a.n. Adam Hawa
            </p>

          </div>


          {/* ======================================== */}
          {/* ADDRESS */}
          {/* ======================================== */}

          <div className="mt-8">

            <p
              className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.18em]
                text-stone-500
              "
            >
              Send Gift
            </p>

            <p
              className="
                mt-3
                max-w-[280px]
                text-sm
                leading-6
                text-stone-600
              "
            >
              Jl. Contoh No. 123,
              <br />
              Jakarta, Indonesia.
            </p>

          </div>

        </div>

      </main>
    </div>
  );
}