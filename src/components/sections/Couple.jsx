import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Couple() {
  const rootRef = useRef(null);

  // ========================================
  // COUPLE ENTRANCE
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
          ".couple-title",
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
          ".couple-description",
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
        // NAMES
        // ========================================

        .fromTo(
          ".couple-names",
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
      {/* ======================================== */}
      {/* CONTENT */}
      {/* ======================================== */}

      <main className="w-full">

        {/* ======================================== */}
        {/* TITLE */}
        {/* ======================================== */}

        <h1
          className="
            couple-title
            font-display
            text-5xl
            font-light
            leading-[0.95]
            tracking-[-0.04em]
          "
        >
          Two people,
          <br />
          one story.
        </h1>


        {/* ======================================== */}
        {/* DESCRIPTION */}
        {/* ======================================== */}

        <p
          className="
            couple-description
            mt-8
            max-w-[300px]
            text-sm
            leading-6
            text-stone-600
          "
        >
          Dua perjalanan yang akhirnya bertemu
          dan memutuskan untuk berjalan bersama.
        </p>


        {/* ======================================== */}
        {/* NAMES */}
        {/* ======================================== */}

        <div className="couple-names mt-12 space-y-5">

          <div>
            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.18em]
                text-stone-500
              "
            >
              The Groom
            </p>

            <p
              className="
                mt-2
                font-display
                text-3xl
                font-light
              "
            >
              Adam
            </p>
          </div>


          <div>
            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.18em]
                text-stone-500
              "
            >
              The Bride
            </p>

            <p
              className="
                mt-2
                font-display
                text-3xl
                font-light
              "
            >
              Hawa
            </p>
          </div>

        </div>

      </main>
    </div>
  );
}