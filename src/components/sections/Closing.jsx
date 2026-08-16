import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Closing() {
  const rootRef = useRef(null);

  // ========================================
  // CLOSING ENTRANCE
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
        // LABEL
        // ========================================

        .fromTo(
          ".closing-label",
          {
            opacity: 0,
            y: 15,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
        )

        // ========================================
        // TITLE
        // ========================================

        .fromTo(
          ".closing-title",
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
          },
          "-=0.3",
        )

        // ========================================
        // MESSAGE
        // ========================================

        .fromTo(
          ".closing-message",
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
          ".closing-names",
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
        justify-center
        px-6
        text-center
      "
    >
      <main className="w-full">

        {/* ======================================== */}
        {/* LABEL */}
        {/* ======================================== */}

        <p
          className="
            closing-label
            text-[10px]
            font-medium
            uppercase
            tracking-[0.18em]
            text-stone-500
          "
        >
          The Beginning
        </p>


        {/* ======================================== */}
        {/* TITLE */}
        {/* ======================================== */}

        <h1
          className="
            closing-title
            mt-6
            font-display
            text-6xl
            font-light
            leading-[0.9]
            tracking-[-0.05em]
          "
        >
          Thank
          <br />
          You.
        </h1>


        {/* ======================================== */}
        {/* MESSAGE */}
        {/* ======================================== */}

        <p
          className="
            closing-message
            mx-auto
            mt-8
            max-w-[280px]
            text-sm
            leading-6
            text-stone-600
          "
        >
          Terima kasih telah menjadi bagian
          dari perjalanan dan kebahagiaan
          kami.
        </p>


        {/* ======================================== */}
        {/* NAMES */}
        {/* ======================================== */}

        <div className="closing-names mt-10">

          <p
            className="
              font-display
              text-3xl
              font-light
              tracking-[-0.03em]
            "
          >
            Adam & Hawa
          </p>

          <p
            className="
              mt-3
              text-[10px]
              font-medium
              uppercase
              tracking-[0.18em]
              text-stone-500
            "
          >
            12 December 2026
          </p>

        </div>

      </main>
    </div>
  );
}