import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const wishes = [
  {
    message:
      "Selamat menempuh hidup baru. Semoga selalu menjadi keluarga yang penuh kebahagiaan.",
    name: "Ahmad",
  },
  {
    message:
      "Barakallahu lakuma. Semoga pernikahan kalian dipenuhi sakinah, mawaddah, dan rahmah.",
    name: "Fatimah",
  },
  {
    message:
      "Happy wedding, Adam & Hawa! Semoga selalu bahagia dan saling menguatkan.",
    name: "Raka",
  },
];

export default function Wishes() {
  const rootRef = useRef(null);

  // ========================================
  // WISHES ENTRANCE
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
          ".wishes-title",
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
          ".wishes-description",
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
        // WISHES
        // ========================================

        .fromTo(
          ".wish-item",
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
            wishes-title
            font-display
            text-5xl
            font-light
            leading-[0.95]
            tracking-[-0.04em]
          "
        >
          Words
          <br />
          from you.
        </h1>


        {/* ======================================== */}
        {/* DESCRIPTION */}
        {/* ======================================== */}

        <p
          className="
            wishes-description
            mt-7
            max-w-[300px]
            text-sm
            leading-6
            text-stone-600
          "
        >
          Doa dan ucapan dari orang-orang
          yang ikut merayakan kebahagiaan kami.
        </p>


        {/* ======================================== */}
        {/* WISHES LIST */}
        {/* ======================================== */}

        <div className="mt-10">

          {wishes.map((wish, index) => (
            <article
              key={`${wish.name}-${index}`}
              className="
                wish-item
                border-t
                border-stone-300
                py-6
              "
            >

              {/* ======================================== */}
              {/* MESSAGE */}
              {/* ======================================== */}

              <p
                className="
                  max-w-[310px]
                  font-display
                  text-2xl
                  font-light
                  leading-[1.15]
                  tracking-[-0.02em]
                "
              >
                “{wish.message}”
              </p>


              {/* ======================================== */}
              {/* NAME */}
              {/* ======================================== */}

              <p
                className="
                  mt-5
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.18em]
                  text-stone-500
                "
              >
                — {wish.name}
              </p>

            </article>
          ))}

        </div>

      </main>
    </div>
  );
}