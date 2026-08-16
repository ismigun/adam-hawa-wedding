import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

import Countdown from "../ui/Countdown";
import { wedding } from "../../data/wedding";

export default function Event() {
  const rootRef = useRef(null);

  // ========================================
  // EVENT ENTRANCE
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
          ".event-title",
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
          ".event-intro",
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
        // EVENT CARDS
        // ========================================

        .fromTo(
          ".event-card",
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
            event-title
            font-display
            text-5xl
            font-light
            leading-[0.95]
            tracking-[-0.04em]
          "
        >
          Join us
          <br />
          on our day.
        </h1>


        {/* ======================================== */}
        {/* INTRO */}
        {/* ======================================== */}

        <p
          className="
            event-intro
            mt-7
            max-w-[300px]
            text-sm
            leading-6
            text-stone-600
          "
        >
          Dengan penuh kebahagiaan, kami
          mengundang Anda untuk menjadi bagian
          dari hari istimewa kami.
        </p>


        {/* ======================================== */}
        {/* EVENTS */}
        {/* ======================================== */}

        <div className="mt-10 space-y-5">


          {/* ======================================== */}
          {/* AKAD */}
          {/* ======================================== */}

          <div
            className="
              event-card
              border-t
              border-stone-300
              pt-5
            "
          >

            {/* ======================================== */}
            {/* EVENT HEADER */}
            {/* ======================================== */}

            <div
              className="
                grid
                grid-cols-[1fr_auto]
                items-center
                gap-3
              "
            >

              <p
                className="
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.18em]
                  text-stone-500
                "
              >
                {wedding.events.akad.title}
              </p>

              <Countdown
                event={wedding.events.akad}
              />

            </div>


            {/* ======================================== */}
            {/* EVENT INFORMATION */}
            {/* ======================================== */}

            <div
              className="
                mt-4
                grid
                grid-cols-[1fr_auto]
                items-end
                gap-4
              "
            >

              {/* DATE */}

              <div>

                <p
                  className="
                    font-display
                    text-3xl
                    font-light
                    leading-none
                  "
                >
                  {new Date(
                    wedding.events.akad.date,
                  ).getDate()}
                </p>

                <p
                  className="
                    mt-2
                    text-xs
                    text-stone-500
                  "
                >
                  {wedding.events.akad.displayDate.replace(
                    /^\d+\s/,
                    "",
                  )}
                </p>

              </div>


              {/* TIME + LOCATION */}

              <div className="text-right">

                <p
                  className="
                    text-sm
                    font-medium
                  "
                >
                  {wedding.events.akad.displayTime}
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-stone-500
                  "
                >
                  {wedding.events.akad.location}
                </p>

              </div>

            </div>


            {/* ======================================== */}
            {/* GOOGLE MAPS */}
            {/* ======================================== */}

            <div className="mt-5 flex justify-end">

              <a
                href={wedding.events.akad.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  inline-flex
                  items-center
                  gap-2
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.16em]
                "
              >

                <span>
                  View on Maps
                </span>

                <span
                  className="
                    text-sm
                    font-light
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                >
                  →
                </span>

              </a>

            </div>

          </div>


          {/* ======================================== */}
          {/* RECEPTION */}
          {/* ======================================== */}

          <div
            className="
              event-card
              border-t
              border-stone-300
              pt-5
            "
          >

            {/* ======================================== */}
            {/* EVENT HEADER */}
            {/* ======================================== */}

            <div
              className="
                grid
                grid-cols-[1fr_auto]
                items-center
                gap-3
              "
            >

              <p
                className="
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.18em]
                  text-stone-500
                "
              >
                {wedding.events.reception.title}
              </p>

              <Countdown
                event={wedding.events.reception}
              />

            </div>


            {/* ======================================== */}
            {/* EVENT INFORMATION */}
            {/* ======================================== */}

            <div
              className="
                mt-4
                grid
                grid-cols-[1fr_auto]
                items-end
                gap-4
              "
            >

              {/* DATE */}

              <div>

                <p
                  className="
                    font-display
                    text-3xl
                    font-light
                    leading-none
                  "
                >
                  {new Date(
                    wedding.events.reception.date,
                  ).getDate()}
                </p>

                <p
                  className="
                    mt-2
                    text-xs
                    text-stone-500
                  "
                >
                  {wedding.events.reception.displayDate.replace(
                    /^\d+\s/,
                    "",
                  )}
                </p>

              </div>


              {/* TIME + LOCATION */}

              <div className="text-right">

                <p
                  className="
                    text-sm
                    font-medium
                  "
                >
                  {wedding.events.reception.displayTime}
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-stone-500
                  "
                >
                  {wedding.events.reception.location}
                </p>

              </div>

            </div>


            {/* ======================================== */}
            {/* GOOGLE MAPS */}
            {/* ======================================== */}

            <div className="mt-5 flex justify-end">

              <a
                href={wedding.events.reception.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  inline-flex
                  items-center
                  gap-2
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.16em]
                "
              >

                <span>
                  View on Maps
                </span>

                <span
                  className="
                    text-sm
                    font-light
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                >
                  →
                </span>

              </a>

            </div>

          </div>

        </div>

      </main>
    </div>
  );
}