import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Opening() {
  const rootRef = useRef(null);

  // ========================================
  // OPENING ENTRANCE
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
        // PHOTO
        // ========================================

        .fromTo(
          ".opening-photo",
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
        // IMAGE
        // ========================================

        .fromTo(
          ".opening-image",
          {
            scale: 1.08,
          },
          {
            scale: 1,
            duration: 1.2,
            ease: "power2.out",
          },
          "<",
        )

        // ========================================
        // NAMES
        // ========================================

        .fromTo(
          ".opening-names",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          "-=0.35",
        )

        // ========================================
        // DATE
        // ========================================

        .fromTo(
          ".opening-date",
          {
            opacity: 0,
            y: 12,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          "-=0.3",
        );
    }, rootRef);

    return () => {
      context.revert();
    };
  }, []);

  // ========================================
  // RENDER
  // ========================================

  return (
    <div
      ref={rootRef}
      className="
        flex
        h-full
        w-full
        flex-col
      "
    >

      {/* ======================================== */}
      {/* CENTERED CONTENT */}
      {/* ======================================== */}

      <main
        className="
          flex
          flex-1
          w-full
          flex-col
          justify-center
        "
      >

        {/* ======================================== */}
        {/* PHOTO */}
        {/* ======================================== */}

        <div className="opening-photo px-6">

          <div
            className="
              aspect-square
              w-full
              overflow-hidden
              bg-stone-300
            "
          >

            <img
              src="/images/couple.png"
              alt="Adam dan Hawa"
              className="
                opening-image
                h-full
                w-full
                object-cover
              "
            />

          </div>

        </div>


        {/* ======================================== */}
        {/* NAMES */}
        {/* ======================================== */}

        <div className="opening-names px-6 pt-2">

          <h1
            className="
              font-display
              text-3xl
              font-light
              leading-none
              tracking-[-0.05em]
            "
          >
            Adam & Hawa
          </h1>

        </div>


        {/* ======================================== */}
        {/* DATE */}
        {/* ======================================== */}

        <div className="opening-date px-6 pt-4">

          <p
            className="
              text-[11px]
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