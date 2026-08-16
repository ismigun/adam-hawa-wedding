import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Story() {
  const rootRef = useRef(null);

  // ========================================
  // STORY ENTRANCE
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
          ".story-title",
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
        // INTRO
        // ========================================

        .fromTo(
          ".story-intro",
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
        // TIMELINE
        // ========================================

        .fromTo(
          ".story-item",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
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
            story-title
            font-display
            text-5xl
            font-light
            leading-[0.95]
            tracking-[-0.04em]
          "
        >
          It started
          <br />
          with a story.
        </h1>


        {/* ======================================== */}
        {/* INTRO */}
        {/* ======================================== */}

        <p
          className="
            story-intro
            mt-7
            max-w-[300px]
            text-sm
            leading-6
            text-stone-600
          "
        >
          Dua orang yang bertemu, mengenal,
          kemudian memilih untuk berjalan
          bersama.
        </p>


        {/* ======================================== */}
        {/* STORY TIMELINE */}
        {/* ======================================== */}

        <div className="mt-10 space-y-6">

          {/* 2019 */}

          <div className="story-item flex items-start gap-6">

            <p
              className="
                w-10
                shrink-0
                pt-1
                text-[10px]
                font-medium
                uppercase
                tracking-[0.12em]
                text-stone-500
              "
            >
              2019
            </p>

            <div>
              <p
                className="
                  text-sm
                  font-medium
                "
              >
                The Beginning
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  leading-5
                  text-stone-500
                "
              >
                Pertama kali bertemu.
              </p>
            </div>

          </div>


          {/* 2023 */}

          <div className="story-item flex items-start gap-6">

            <p
              className="
                w-10
                shrink-0
                pt-1
                text-[10px]
                font-medium
                uppercase
                tracking-[0.12em]
                text-stone-500
              "
            >
              2023
            </p>

            <div>
              <p
                className="
                  text-sm
                  font-medium
                "
              >
                A New Chapter
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  leading-5
                  text-stone-500
                "
              >
                Memutuskan untuk melangkah
                lebih jauh.
              </p>
            </div>

          </div>


          {/* 2026 */}

          <div className="story-item flex items-start gap-6">

            <p
              className="
                w-10
                shrink-0
                pt-1
                text-[10px]
                font-medium
                uppercase
                tracking-[0.12em]
                text-stone-500
              "
            >
              2026
            </p>

            <div>
              <p
                className="
                  text-sm
                  font-medium
                "
              >
                The Wedding
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  leading-5
                  text-stone-500
                "
              >
                Memulai babak baru bersama.
              </p>
            </div>

          </div>

        </div>

      </main>
    </div>
  );
}